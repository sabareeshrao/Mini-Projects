from pathlib import Path
import pandas as pd
import pytest
from PIL import Image
from chinook_gold.database import initialize
from sql_executor.contract import Execution
from frame_explorer.frames import frame_from_rows, read_sales, read_lookup, normalize, records, snapshot
from frame_explorer.transforms import filter_known, sort_known, aggregate, join_groups
from frame_explorer.chart import chart_data, bar_figure, save_png
from frame_explorer.report import analyze
from frame_explorer.sql_source import load_sql, frame_from_execution

FIX = Path(__file__).resolve().parents[1] / "fixtures"


def test_source():
    frame = read_sales(FIX / "sales.csv")
    assert snapshot(frame)["dtypes"] == {"category": "string", "amount": "Int64"}
    assert records(frame) == [{"category": "Books", "amount": 10}, {"category": "Books", "amount": 20},
                              {"category": "Music", "amount": 5}, {"category": "Music", "amount": None}]
    assert frame["amount"].isna().sum() == 1


def test_row_constructor():
    value = 9007199254740993
    frame = frame_from_rows(["x"], iter([(value,), (None,)]))
    assert records(frame) == [{"x": value}, {"x": None}]


@pytest.mark.parametrize("columns,rows,error", [
    (["category"], [("Books",)], "missing_column"),
    (["category", "amount"], [("Books",)], "row_width_mismatch"),
    (["category", "category"], [("Books", "Music")], "invalid_column_labels")])
def test_shape(columns, rows, error):
    with pytest.raises(ValueError, match=error):
        normalize(frame_from_rows(columns, rows))


@pytest.mark.parametrize("category,amount,error", [
    ("Books", True, "invalid_amount"), ("Books", -1, "invalid_amount"),
    ("Books", 0.5, "invalid_amount"), ("Books", 10**12, "invalid_amount"),
    ("", 1, "invalid_category"), (None, 1, "invalid_category")])
def test_invalid_values(category, amount, error):
    with pytest.raises(ValueError, match=error):
        normalize(frame_from_rows(["category", "amount"], [(category, amount)]))


def test_transformations():
    frame = read_sales(FIX / "sales.csv")
    original = frame.copy(deep=True)
    filtered = sort_known(filter_known(frame, 10))
    assert records(filtered) == [{"category": "Books", "amount": 20}, {"category": "Books", "amount": 10}]
    aggregate(frame)
    pd.testing.assert_frame_equal(frame, original)


def test_groups():
    groups = aggregate(read_sales(FIX / "sales.csv"))
    assert records(groups) == [
        {"category": "Books", "total": 30, "rows": 2, "known": 2, "missing_rows": 0},
        {"category": "Music", "total": 5, "rows": 2, "known": 1, "missing_rows": 1}]
    assert snapshot(groups)["dtypes"] == {"category": "string", "total": "Int64", "rows": "Int64", "known": "Int64", "missing_rows": "Int64"}
    assert groups["total"].sum() == 35


def test_join():
    groups = aggregate(read_sales(FIX / "sales.csv"))
    lookup = read_lookup(FIX / "categories.csv").iloc[:1]
    joined = join_groups(groups, lookup)
    assert joined["total"].tolist() == [30, 5]
    assert records(joined)[1]["department"] is None
    assert joined["lookup_status"].tolist() == ["both", "left_only"]


def test_duplicate_lookup():
    groups = aggregate(read_sales(FIX / "sales.csv"))
    lookup = read_lookup(FIX / "categories.csv").iloc[:1]
    with pytest.raises(ValueError, match="duplicate_lookup_key"):
        join_groups(groups, pd.concat([lookup, lookup]))


def test_empty(tmp_path):
    source = tmp_path / "empty.csv"
    source.write_text("category,amount\n")
    chart = tmp_path / "empty.png"
    report = analyze(read_sales(source), read_lookup(FIX / "categories.csv"), unit="units", source="empty", chart_path=chart)
    assert report["before"]["rows"] == report["groups"]["rows"] == report["joined"]["rows"] == []
    assert report["chart"] is None and not chart.exists()


def test_unknown_total(tmp_path):
    frame = frame_from_rows(["category", "amount"], [("Music", None), ("Books", 0)])
    report = analyze(frame, read_lookup(FIX / "categories.csv"), unit="units", source="unknown", chart_path=tmp_path / "known.png")
    assert [r["total"] for r in report["groups"]["rows"]] == [0, None]
    assert report["unknown_total_groups"] == 1
    assert report["chart"]["labels"] == ["Books"]
    assert report["chart"]["values"] == [0]


def test_chart(tmp_path):
    groups = aggregate(read_sales(FIX / "sales.csv"))
    fig, ax = bar_figure(groups, "category", "total", unit="units", title="Category totals")
    assert [p.get_height() for p in ax.patches] == [30, 5]
    assert [t.get_text() for t in ax.get_xticklabels()] == ["Books", "Music"]
    assert [t.get_text() for t in ax.texts] == ["30", "5"]
    assert ax.get_ylabel() == "Total (units)"
    save_png(fig, tmp_path / "actual.png")
    path = tmp_path / "actual.png"
    with Image.open(path) as image:
        assert image.format == "PNG" and image.size == (864, 528)
        image.load()
    before = path.read_bytes()
    with pytest.raises(FileExistsError):
        save_png(fig, path)
    assert path.read_bytes() == before


@pytest.mark.parametrize("rows,error", [
    ([], "invalid_chart_labels"), ([("A", 1), ("A", 2)], "duplicate_chart_label"),
    ([("A", None)], "invalid_chart_value"), ([("A", float("inf"))], "invalid_chart_value"),
    ([(str(i), i) for i in range(21)], "invalid_chart_labels")])
def test_bad_chart(rows, error):
    with pytest.raises(ValueError, match=error):
        chart_data(frame_from_rows(["name", "value"], rows), "name", "value")


def test_csv_policy(tmp_path):
    source = tmp_path / "sales.csv"
    source.write_text("category,amount\nNA,0\n")
    assert records(read_sales(source)) == [{"category": "NA", "amount": 0}]
    with pytest.raises(ValueError, match="missing_column"):
        read_sales(FIX / "categories.csv")


def test_sql(tmp_path):
    path = tmp_path / "chinook.db"
    initialize(path)
    before = path.read_bytes()
    frame = load_sql(path)
    assert dict(zip(aggregate(frame)["category"], aggregate(frame)["total"])) == {"Brazil": 5, "Canada": 8}
    assert len(frame) == 13 and path.read_bytes() == before


def test_bad_sql(tmp_path):
    with pytest.raises(ValueError, match="sql_result_not_successful"):
        load_sql(tmp_path / "absent.db")
    assert not (tmp_path / "absent.db").exists()
    with pytest.raises(ValueError, match="sql_result_not_successful"):
        frame_from_execution(Execution("error", "DATABASE", "failed", 0))
    with pytest.raises(ValueError, match="sql_result_over_limit"):
        frame_from_execution(Execution("ok", "OK", "", 0, ("x",), ((1,),) * 201))
