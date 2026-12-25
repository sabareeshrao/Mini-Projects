# Asynchronous I/O and Bounded Task Concurrency (D01-M24)

Run independent lookups in one Python event loop with an explicit concurrency limit. Keep each result attached to its original ID even when another lookup finishes first, fails, or times out. This is a real local Python program with simulated I/O, not a network client or a browser Python runtime.

## Prerequisites and run

Use Python 3.12, Bash/Git Bash and uv from the cloned Mini-Projects repository. Reuses the src layout and locked test tooling from D01-M21, actual SourceRecord and to_json from D01-M22 (source-catalog 0.1.0), and actual ClientError categories and read-only bounded retry concept from D01-M23 (http-json-client 0.1.0). The latter's synchronous HTTP calls are not used inside the event loop.

```bash
uv sync --locked --python 3.12
uv run --locked async-lookup --limit 2
uv run --locked async-lookup --limit 1
uv run --locked async-lookup --limit 3
uv run --locked pytest -q
```

Five fixture lookups produce successes a and b, independent permanent failure c, timeout d, and recovered transient failure e (two attempts). The results mapping preserves input order and IDs; completion_order is recorded as workers actually settle, and may vary under scheduling pressure. With limit two, the measured peak is two. No API keys or real service needed. Exit 0 means the batch finished (individual results may be errors); invalid CLI settings exit 2.

## Reusable contract

`await run_batch(jobs, lookup, limit=2, max_attempts=2, backoff=0.01)` returns `BatchReport`. Each `Lookup(id, delay, timeout, scenario)` carries a unique canonical ID, simulated delay (seconds), and positive cooperative timeout (seconds). Inject an asynchronous callable `lookup(Lookup, attempt) -> Awaitable[SourceRecord]`. The record ID must match the job ID; a mismatch becomes invalid_record. Results are keyed by job ID, with success/error/timeout, attempt count, value or error. Input duplicates and invalid bounds are rejected before starting tasks.

The semaphore is a gate with a bounded number of permits. Each worker holds one permit from admission until completion, including retry backoff. The per-task deadline starts on admission and covers all attempts and backoff, not queue wait. Retry only the prior HTTP client's transient_http category, with at most two total attempts and a fixed delay between 0 and 1 seconds. Completed jobs are appended in actual completion order; gather returns results in input order. Ordinary failures become local error records. Cancellation of the parent propagates, cancels unfinished tasks, waits for cleanup, and does not return a false complete report. Timeout and cancellation depend on cooperative awaitable code; blocking functions or cancellation-suppressing adapters are not supported. A task is scheduled per input, so production-scale streams would need a bounded queue, overall deadline, network rate controls and observability. The fixture has no real network, throughput SLA or model calls.

25 pytest cases cover all five outcomes, event-controlled out-of-order completion, independently measured peak 1/2/3, exhausted and disabled retries, timeout including backoff, queue wait, timeout cleanup, parent cancellation of running and queued tasks, mismatched IDs, isolated unexpected exceptions, empty batch and invalid inputs.
