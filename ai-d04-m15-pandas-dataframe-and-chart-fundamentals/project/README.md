# D04-M15 — Pandas DataFrame and Chart Fundamentals

Day 04 · learning order position 10. Required prerequisite for D04-M10's agent result presenter. This fixture-driven lesson uses pandas and Matplotlib, not an LLM. Optional SQL source reuses [D04-M08](../../ai-d04-m08-read-only-sql-executor-with-timeout/project/) and [D04-M02](../../ai-d04-m02-chinook-gold-dataset/project/).

## Install and run

From the repository root with Python 3.12, uv 0.13.15 and Bash/Git Bash:

```bash
cd ai-d04-m15-pandas-dataframe-and-chart-fundamentals/project
uv sync --locked --python 3.12
uv run --locked frame-explorer --csv fixtures/sales.csv --lookup fixtures/categories.csv --minimum 10 --chart category-totals.png
uv run --locked chinook-gold init chinook.db
uv run --locked frame-explorer --db chinook.db --lookup fixtures/categories.csv --chart country-customers.png
uv run --locked frame-explorer --csv fixtures/empty.csv --lookup fixtures/categories.csv --chart empty.png
uv run --locked frame-explorer --csv fixtures/categories.csv --lookup fixtures/categories.csv
uv run --locked pytest -q
```

Use unused chart output paths; saves are exclusive and refuse existing files. Last example intentionally exits 1 with missing_column. Successful JSON reports exit 0. Header-only input succeeds but produces no chart. No live model or user data.

## Explicit source and transformation policy

- CSV header category,amount; nullable pandas Int64 amount; blank amount alone counts as missing. Literal category NA is not missing; category must be nonblank and trimmed. Nonnegative integer observations up to 1 billion, at most 10,000 rows. Generic row constructor preserves precision and validates unique labels and row widths; use normalize for this particular sales schema.
- Before snapshot is normalized input in source order. Filter selects known amounts at or above minimum and sorts descending by amount then ascending category. The aggregate deliberately uses the complete normalized source, not the filtered view, so changing minimum does not silently change group totals.
- Group on category, sum known values with min_count=1, count all rows, known rows and missing rows. Unknown all-null total stays null, distinct from observed zero. Books = 30, Music = 5; missing amounts = 1; observed sum = 35.
- Left merge unique category lookup keys, one-to-one validation and indicator. Unmatched categories stay in the output with null metadata; duplicate lookup keys rejected. All transformations are nonmutating.
- Optional fixed read-only SQL selects Customer.Country and a unit count of 1 for Brazil/Canada. Uses actual M08 validation/execution, then converts only successful bounded structured results. Brazil = 5, Canada = 8 customers. SQL source unit is customers, CSV source unit is units; fixture database remains unchanged.
- Generic chart_data(frame, label_col, value_col), bar_figure(frame, label_col, value_col, unit=..., title=...), save_png(fig, path); requires 1–20 unique nonblank string labels and finite real values within magnitude 10^13. Only known grouped totals are plotted; unknown group count reported. Empty eligible input produces no chart. Chart uses actual Matplotlib headless Agg, axis units, explicit bar annotations and source order; no model-generated plotting or invented numbers. Chart writes are exclusive, not transactional.
- JSON snapshots contain column names, dtypes and actual rows (missing values serialized as null); report also provides filter, counts, join metadata, unknown count and optional exact chart labels/values. Reusable row adapter, formatting and chart functions are kept independent of the agent's later presenter.

## Verified output

| Category | Total (units) | Rows | Known | Missing |
|---|---:|---:|---:|---:|
| Books | 30 | 2 | 2 | 0 |
| Music | 5 | 2 | 1 | 1 |

[Actual chart PNG](../category-totals.png). 26 automated pytest checks cover real input, dtypes, row precision, data validation, source immutability, exact totals, joins, empty input, unknown vs zero, actual plotted heights/ticks/annotations, decoded PNG and overwrite protection, real guarded SQL and adapter failures.

References: [pandas read_csv](https://pandas.pydata.org/pandas-docs/version/2.3/reference/api/pandas.read_csv.html), [pandas GroupBy](https://pandas.pydata.org/pandas-docs/version/2.3/user_guide/groupby.html), [Matplotlib Agg canvas](https://matplotlib.org/stable/gallery/user_interfaces/canvasagg.html).

From repository root, run `node tests/verify-pandas-dataframe.cjs` to verify actual installed CLI output, plot artifacts and the entire authored replay. Browser shows recorded real results and an actual generated chart, not an in-browser Python runtime. 98 guided steps, 65 progressive edits, 31 terminal steps, final output and checklist. Generated uv.lock is committed separately.

[Live simulator](https://sabareeshrao.github.io/Mini-Projects/ai-d04-m15-pandas-dataframe-and-chart-fundamentals/#step=0)
