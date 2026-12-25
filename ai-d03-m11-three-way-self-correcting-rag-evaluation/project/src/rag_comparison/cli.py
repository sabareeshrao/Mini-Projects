import argparse
import json
import math
from pathlib import Path
from .data import DEFAULT_ROOT
from .runner import compare
def main(argv=None):
    parser = argparse.ArgumentParser(description="Compare fixed and bounded adaptive RAG on the frozen Day 02 questions.")
    parser.add_argument("--mode",choices=["fixture","live"],default="fixture")
    parser.add_argument("--corpus-project",type=Path,default=DEFAULT_ROOT)
    parser.add_argument("--plan",type=Path,default=Path("fixtures/plan.jsonl"))
    parser.add_argument("--output",type=Path,required=True)
    parser.add_argument("--allow-api",action="store_true")
    parser.add_argument("--input-usd-per-million",type=float)
    parser.add_argument("--output-usd-per-million",type=float)
    a = parser.parse_args(argv)
    rates = (a.input_usd_per_million,a.output_usd_per_million)
    if all(x is None for x in rates): rates = None
    if rates is not None and (not a.allow_api or any(x is None or not math.isfinite(x) or x<0 for x in rates)):
        parser.error("Provide both finite nonnegative rates only with --allow-api.")
    if a.allow_api and a.mode!="live": parser.error("API evaluation requires live mode.")
    try:
        if a.output.exists(): raise ValueError("Choose a new output path.")
        report = compare(a.corpus_project,a.plan,a.mode,a.allow_api,rates)
        with a.output.open("x",encoding="utf-8") as handle:
            json.dump(report,handle,indent=2,ensure_ascii=False)
        summary = {k:v for k,v in report.items() if k!="configs"}
        summary["configs"] = [{k:v for k,v in c.items() if k!="rows"} for c in report["configs"]]
        summary["report_file"] = str(a.output)
        print(json.dumps(summary,indent=2,ensure_ascii=False))
        return 0 if all(c["status"]=="measured" and c["metrics"]["judged"]==30 for c in report["configs"] if c["config"]!="api" or a.allow_api or a.mode=="fixture") else 2
    except (OSError, ValueError, RuntimeError) as exc:
        parser.error(str(exc))

if __name__ == "__main__":
    raise SystemExit(main())
