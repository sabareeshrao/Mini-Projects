import asyncio

from http_json_client.client import ClientError
from source_catalog.records import SourceRecord

from .batch import Lookup


async def fixture_lookup(job: Lookup, attempt: int) -> SourceRecord:
    await asyncio.sleep(job.delay)
    if job.scenario == "fail":
        raise ClientError("client_http", [])
    if job.scenario == "always_retry" or (job.scenario == "retry" and attempt == 1):
        raise ClientError("transient_http", [])
    return SourceRecord(job.id, f"Local source {job.id}", ("fixture",))


def example_jobs() -> list[Lookup]:
    return [
        Lookup("a", 0.08, 0.5),
        Lookup("b", 0.01, 0.5),
        Lookup("c", 0.01, 0.5, "fail"),
        Lookup("d", 0.5, 0.04),
        Lookup("e", 0.01, 0.5, "retry"),
    ]
