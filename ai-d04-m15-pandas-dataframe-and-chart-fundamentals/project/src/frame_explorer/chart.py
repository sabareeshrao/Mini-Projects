from math import isfinite
from numbers import Real, Integral
from pathlib import Path
from matplotlib.figure import Figure
from matplotlib.backends.backend_agg import FigureCanvasAgg
import pandas as pd
from .frames import require_columns


def chart_data(frame: pd.DataFrame, label_col: str, value_col: str) -> tuple[list, list]:
    require_columns(frame, label_col, value_col)
    labels = frame[label_col].tolist()
    values = frame[value_col].tolist()
    if not 1 <= len(labels) <= 20 or any(not isinstance(v, str) or not v.strip() for v in labels):
        raise ValueError("invalid_chart_labels")
    if len(set(labels)) != len(labels):
        raise ValueError("duplicate_chart_label")
    if any(isinstance(v, bool) or not isinstance(v, Real) or abs(v) > 10**13 or not isfinite(v) for v in values):
        raise ValueError("invalid_chart_value")
    return labels, [int(v) if isinstance(v, Integral) else float(v) for v in values]


def bar_figure(frame: pd.DataFrame, label_col: str, value_col: str, *, unit: str, title: str):
    labels, values = chart_data(frame, label_col, value_col)
    if not isinstance(unit, str) or not unit.strip() or not isinstance(title, str) or not title.strip():
        raise ValueError("chart_title_and_unit_required")
    fig = Figure(figsize=(7.2, 4.4), dpi=120, layout="constrained")
    FigureCanvasAgg(fig)
    ax = fig.subplots()
    bars = ax.bar(labels, values, color="#C96F23", width=0.55)
    ax.set_title(title, loc="left", weight="bold")
    ax.set_xlabel(label_col.replace("_", " ").capitalize())
    ax.set_ylabel(f"{value_col.replace('_', ' ').capitalize()} ({unit})")
    ax.bar_label(bars, labels=[str(v) for v in values], padding=4)
    ax.margins(y=0.18)
    ax.set_axisbelow(True)
    ax.grid(axis="y", alpha=0.22)
    if len(labels) > 6:
        ax.tick_params(axis="x", labelrotation=35)
    return fig, ax


def save_png(fig: Figure, path: Path) -> None:
    if path.suffix.lower() != ".png":
        raise ValueError("chart_requires_png")
    with path.open("xb") as output:
        fig.savefig(output, format="png")
