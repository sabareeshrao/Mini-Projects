import argparse
import asyncio
import json

from source_catalog.records import to_json

from .batch import BatchReport, run_batch
from .fixture import example_jobs, fixture_lookup


def as_json(report: BatchReport) -> dict:
    return {
        "mode": "LOCAL SIMULATED I/O",
        "results": {
            key: {"id": result.id, "status": result.status,
                  "attempts": result.attempts,
                  "value": to_json(result.value) if result.value else None,
                  "error": result.error}
            for key, result in report.results.items()
        },
        "completion_order": list(report.completion_order),
        "peak_active": report.peak_active,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Run five local asynchronous lookups.")
    parser.add_argument("--limit", type=int, default=2)
    args = parser.parse_args()
    try:
        report = asyncio.run(run_batch(example_jobs(), fixture_lookup, limit=args.limit))
    except ValueError as exc:
        parser.error(str(exc))
    print(json.dumps(as_json(report)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
