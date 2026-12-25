import asyncio
from collections.abc import Awaitable, Callable, Sequence
from dataclasses import dataclass
from math import isfinite
from typing import Literal

from http_json_client.client import ClientError
from source_catalog.records import SourceRecord


@dataclass(frozen=True)
class Lookup:
    id: str
    delay: float
    timeout: float
    scenario: Literal["ok", "fail", "retry", "always_retry"] = "ok"


@dataclass(frozen=True)
class Result:
    id: str
    status: Literal["success", "error", "timeout"]
    attempts: int
    value: SourceRecord | None = None
    error: str | None = None


@dataclass(frozen=True)
class BatchReport:
    results: dict[str, Result]
    completion_order: tuple[str, ...]
    peak_active: int


LookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]


def validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,
             backoff: float) -> None:
    if type(limit) is not int or not 1 <= limit <= 32:
        raise ValueError("limit must be an integer from 1 to 32")
    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:
        raise ValueError("max_attempts must be 1 or 2")
    if not isfinite(backoff) or not 0 <= backoff <= 1:
        raise ValueError("backoff must be between 0 and 1 seconds")
    seen: set[str] = set()
    for job in jobs:
        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():
            raise ValueError("IDs must be nonempty canonical strings")
        if job.id in seen:
            raise ValueError("duplicate lookup ID")
        seen.add(job.id)
        if not isfinite(job.delay) or job.delay < 0:
            raise ValueError("delay must be finite and nonnegative")
        if not isfinite(job.timeout) or job.timeout <= 0:
            raise ValueError("timeout must be finite and positive")


async def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,
                    limit: int = 2, max_attempts: int = 2,
                    backoff: float = 0.01) -> BatchReport:
    jobs = tuple(jobs)
    validate(jobs, limit, max_attempts, backoff)
    slots = asyncio.Semaphore(limit)
    active = peak = 0
    completed: list[str] = []

    async def worker(job: Lookup) -> Result:
        nonlocal active, peak
        async with slots:
            active += 1
            peak = max(peak, active)
            attempts = 0
            try:
                async with asyncio.timeout(job.timeout):
                    for attempts in range(1, max_attempts + 1):
                        try:
                            value = await lookup(job, attempts)
                            if not isinstance(value, SourceRecord) or value.id != job.id:
                                return Result(job.id, "error", attempts, error="invalid_record")
                            return Result(job.id, "success", attempts, value)
                        except ClientError as exc:
                            if exc.category != "transient_http" or attempts == max_attempts:
                                return Result(job.id, "error", attempts, error=exc.category)
                            await asyncio.sleep(backoff)
            except TimeoutError:
                return Result(job.id, "timeout", attempts, error="timeout")
            except Exception:
                return Result(job.id, "error", attempts, error="lookup_failed")
            finally:
                active -= 1
        raise AssertionError("bounded attempt loop unexpectedly ended")

    async def tracked(job: Lookup) -> Result:
        result = await worker(job)
        completed.append(job.id)
        return result

    tasks = [asyncio.create_task(tracked(job)) for job in jobs]
    try:
        ordered = await asyncio.gather(*tasks)
    finally:
        for task in tasks:
            if not task.done():
                task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)
    return BatchReport({result.id: result for result in ordered},
                       tuple(completed), peak)
