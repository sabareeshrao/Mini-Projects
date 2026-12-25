from numbers import Integral
from pathlib import Path
import pandas as pd


MAX_ROWS = 10_000
MAX_AMOUNT = 1_000_000_000


def require_columns(frame: pd.DataFrame, *names: str) -> None:
    columns = frame.columns
    if not columns.is_unique or any(not isinstance(c, str) or not c.strip() for c in columns):
        raise ValueError("invalid_column_labels")
    if not set(names) <= set(columns):
        raise ValueError("missing_column")


def frame_from_rows(columns, rows) -> pd.DataFrame:
    labels = list(columns)
    rows = list(rows)
    if any(len(row) != len(labels) for row in rows):
        raise ValueError("row_width_mismatch")
    frame = pd.DataFrame(rows, columns=labels, dtype=object)
    require_columns(frame)
    return frame


def read_sales(path: Path) -> pd.DataFrame:
    try:
        frame = pd.read_csv(path, dtype={"category": "string", "amount": "Int64"},
                            keep_default_na=False, na_values={"amount": [""]})
    except (OSError, ValueError, TypeError):
        raise ValueError("invalid_sales_csv") from None
    require_columns(frame, "category", "amount")
    if list(frame.columns) != ["category", "amount"] or not isinstance(frame.index, pd.RangeIndex):
        raise ValueError("invalid_sales_shape")
    return normalize(frame)


def read_lookup(path: Path) -> pd.DataFrame:
    try:
        frame = pd.read_csv(path, dtype="string", keep_default_na=False)
    except (OSError, ValueError, TypeError):
        raise ValueError("invalid_lookup_csv") from None
    require_columns(frame, "category", "department")
    if list(frame.columns) != ["category", "department"] or not isinstance(frame.index, pd.RangeIndex):
        raise ValueError("invalid_lookup_shape")
    return frame


def normalize(frame: pd.DataFrame) -> pd.DataFrame:
    require_columns(frame, "category", "amount")
    if len(frame) > MAX_ROWS:
        raise ValueError("too_many_rows")
    clean = frame.loc[:, ["category", "amount"]].copy()
    if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in clean["category"]):
        raise ValueError("invalid_category")
    clean["category"] = clean["category"].astype("string")
    present = clean["amount"].dropna()
    if any(isinstance(v, bool) or not isinstance(v, Integral) or not 0 <= v <= MAX_AMOUNT for v in present):
        raise ValueError("invalid_amount")
    clean["amount"] = clean["amount"].astype("Int64")
    return clean.reset_index(drop=True)


def records(frame: pd.DataFrame) -> list[dict]:
    plain = frame.astype(object).where(frame.notna(), None)
    return plain.to_dict(orient="records")


def snapshot(frame: pd.DataFrame) -> dict:
    return {"columns": list(frame.columns), "dtypes": {name: str(dtype) for name, dtype in frame.dtypes.items()},
            "rows": records(frame)}
