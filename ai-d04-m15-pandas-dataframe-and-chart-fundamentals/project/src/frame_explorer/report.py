from pathlib import Path
import pandas as pd
from .frames import normalize, records, snapshot
from .transforms import filter_known, sort_known, aggregate, join_groups
from .chart import bar_figure, chart_data, save_png


def analyze(frame: pd.DataFrame, lookup: pd.DataFrame, *, unit: str, source: str,
            minimum: int = 0, chart_path: Path | None = None) -> dict:
    if not isinstance(unit, str) or not unit.strip():
        raise ValueError("unit_required")
    before = normalize(frame)
    filtered = sort_known(filter_known(before, minimum))
    grouped = aggregate(before)
    joined = join_groups(grouped, lookup)
    eligible = grouped.dropna(subset=["total"])
    chart = None
    omitted = len(grouped) - len(eligible)
    if chart_path is not None and not eligible.empty:
        labels, values = chart_data(eligible, "category", "total")
        fig, ax = bar_figure(eligible, "category", "total", unit=unit, title="Category totals")
        save_png(fig, chart_path)
        chart = {"file": chart_path.name, "labels": labels, "values": values, "unit": unit}
    return {"source": source, "unit": unit, "before": snapshot(before),
            "missing_amount_rows": int(before["amount"].isna().sum()),
            "filter_minimum": int(minimum), "filtered_sorted": snapshot(filtered),
            "groups": snapshot(grouped), "joined": snapshot(joined),
            "unmatched_groups": int(joined["lookup_status"].eq("left_only").sum()),
            "unknown_total_groups": omitted, "chart": chart}
