import asyncio

import pytest
from http_json_client.client import ClientError
from source_catalog.records import SourceRecord

from async_lookup.batch import Lookup, run_batch
from async_lookup.cli import as_json
from async_lookup.fixture import example_jobs, fixture_lookup


def test_five_results():
    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))
    assert list(report.results) == list("abcde")
    assert {k: v.status for k, v in report.results.items()} == {
        "a": "success", "b": "success", "c": "error", "d": "timeout", "e": "success"}
    assert report.results["e"].attempts == 2
    assert report.results["c"].attempts == report.results["d"].attempts == 1
    assert report.peak_active == 2
    assert set(report.completion_order) == set("abcde")
    assert as_json(report)["results"]["e"]["value"]["id"] == "e"


def test_completion_order_is_not_input_order():
    async def demo():
        first_started = asyncio.Event()
        release_first = asyncio.Event()

        async def controlled(job, attempt):
            if job.id == "a":
                first_started.set()
                await release_first.wait()
            else:
                await first_started.wait()
                release_first.set()
            return SourceRecord(job.id, job.id, ())

        jobs = [Lookup("a", 0, 1), Lookup("b", 0, 1)]
        return await run_batch(jobs, controlled)

    report = asyncio.run(demo())
    assert list(report.results) == ["a", "b"]
    assert report.completion_order == ("b", "a")


@pytest.mark.parametrize("limit", [1, 2, 3])
def test_measured_limit(limit):
    async def demo():
        active = peak = 0

        async def measured(job, attempt):
            nonlocal active, peak
            active += 1
            peak = max(peak, active)
            try:
                await asyncio.sleep(0.01)
                return SourceRecord(job.id, job.id, ())
            finally:
                active -= 1

        jobs = [Lookup(str(i), 0, 1) for i in range(9)]
        report = await run_batch(jobs, measured, limit=limit)
        assert active == 0 and peak == report.peak_active == limit
        assert len(report.results) == 9

    asyncio.run(demo())


def test_exhausted_retry():
    job = Lookup("x", 0, 1, "always_retry")
    result = asyncio.run(run_batch([job], fixture_lookup)).results["x"]
    assert (result.status, result.attempts, result.error) == ("error", 2, "transient_http")


def test_no_retry_policy():
    job = Lookup("x", 0, 1, "retry")
    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results["x"]
    assert (result.status, result.attempts) == ("error", 1)


def test_timeout_includes_backoff():
    job = Lookup("x", 0, 0.02, "always_retry")
    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results["x"]
    assert (result.status, result.attempts) == ("timeout", 1)


def test_queue_wait_does_not_spend_budget():
    jobs = [Lookup("a", 0.05, 1), Lookup("b", 0, 0.02)]
    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))
    assert all(result.status == "success" for result in report.results.values())


def test_timeout_cleans_up_io():
    async def demo():
        cleaned = asyncio.Event()

        async def blocked(job, attempt):
            try:
                await asyncio.Event().wait()
            finally:
                cleaned.set()

        report = await run_batch([Lookup("x", 0, 0.02)], blocked)
        assert report.results["x"].status == "timeout"
        assert cleaned.is_set()
        assert asyncio.all_tasks() == {asyncio.current_task()}

    asyncio.run(demo())


def test_parent_cancellation_cleans_running_and_queued():
    async def demo():
        started = set()
        cleaned = set()
        two_started = asyncio.Event()

        async def blocked(job, attempt):
            started.add(job.id)
            if len(started) == 2:
                two_started.set()
            try:
                await asyncio.Event().wait()
            finally:
                cleaned.add(job.id)

        jobs = [Lookup(str(i), 0, 10) for i in range(5)]
        batch = asyncio.create_task(run_batch(jobs, blocked))
        await asyncio.wait_for(two_started.wait(), 1)
        batch.cancel()
        with pytest.raises(asyncio.CancelledError):
            await asyncio.wait_for(batch, 1)
        assert len(started) == 2 and cleaned == started
        assert asyncio.all_tasks() == {asyncio.current_task()}

    asyncio.run(demo())


def test_unexpected_failure_isolated():
    async def lookup(job, attempt):
        if job.id == "bad":
            raise RuntimeError("private detail")
        return SourceRecord(job.id, job.id, ())

    report = asyncio.run(run_batch([Lookup("bad", 0, 1), Lookup("good", 0, 1)], lookup))
    assert report.results["bad"].error == "lookup_failed"
    assert report.results["good"].status == "success"


def test_wrong_record_id_rejected():
    async def wrong(job, attempt):
        return SourceRecord("wrong", "Wrong", ())

    result = asyncio.run(run_batch([Lookup("x", 0, 1)], wrong)).results["x"]
    assert result.error == "invalid_record" and result.value is None


def test_empty_batch():
    report = asyncio.run(run_batch([], fixture_lookup))
    assert report.results == {} and report.completion_order == () and report.peak_active == 0


@pytest.mark.parametrize("jobs,options", [
    ([Lookup("x", 0, 1), Lookup("x", 0, 1)], {}),
    ([Lookup("", 0, 1)], {}),
    ([Lookup(" x", 0, 1)], {}),
    ([Lookup("x", -1, 1)], {}),
    ([Lookup("x", 0, float("inf"))], {}),
    ([Lookup("x", 0, 0)], {}),
    ([Lookup("x", 0, 1)], {"limit": 0}),
    ([Lookup("x", 0, 1)], {"limit": True}),
    ([Lookup("x", 0, 1)], {"limit": 33}),
    ([Lookup("x", 0, 1)], {"max_attempts": 3}),
    ([Lookup("x", 0, 1)], {"backoff": -1}),
])
def test_invalid_configuration_starts_no_io(jobs, options):
    async def forbidden(job, attempt):
        pytest.fail("invalid input started I/O")

    with pytest.raises(ValueError):
        asyncio.run(run_batch(jobs, forbidden, **options))
