from numbers import Integral
import pandas as pd
from .frames import normalize, require_columns


def filter_known(frame: pd.DataFrame, minimum: int) -> pd.DataFrame:
    clean = normalize(frame)
    if isinstance(minimum, bool) or not isinstance(minimum, Integral) or minimum < 0:
        raise ValueError("invalid_minimum")
    mask = clean["amount"].notna() & clean["amount"].ge(minimum)
    return clean.loc[mask].copy()


def sort_known(frame: pd.DataFrame) -> pd.DataFrame:
    clean = normalize(frame)
    return clean.sort_values(["amount", "category"], ascending=[False, True],
                             kind="stable", na_position="last").reset_index(drop=True)


def aggregate(frame: pd.DataFrame) -> pd.DataFrame:
    clean = normalize(frame)
    grouped = clean.groupby("category", sort=True)["amount"]
    totals = grouped.sum(min_count=1).rename("total")
    observations = grouped.size().rename("rows")
    known = grouped.count().rename("known")
    summary = pd.concat([totals, observations, known], axis=1).reset_index()
    summary["missing_rows"] = summary["rows"] - summary["known"]
    return summary


def join_groups(summary: pd.DataFrame, lookup: pd.DataFrame) -> pd.DataFrame:
    require_columns(summary, "category", "total")
    require_columns(lookup, "category", "department")
    right = lookup.loc[:, ["category", "department"]].copy()
    if right["category"].duplicated().any():
        raise ValueError("duplicate_lookup_key")
    for name in ("category", "department"):
        if any(not isinstance(v, str) or not v.strip() or v != v.strip() for v in right[name]):
            raise ValueError("invalid_lookup_value")
        right[name] = right[name].astype("string")
    return summary.merge(right, on="category", how="left", validate="one_to_one",
                         sort=False, indicator="lookup_status")
