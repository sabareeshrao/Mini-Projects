from pathlib import Path
import pandas as pd
from sql_executor.contract import Execution
from sql_executor.executor import execute_sql
from .frames import frame_from_rows


DEMO_SQL = (
    "SELECT Customer.Country AS category, 1 AS amount FROM Customer "
    "WHERE Customer.Country IN ('Brazil', 'Canada') ORDER BY Customer.CustomerId"
)


def frame_from_execution(result: Execution) -> pd.DataFrame:
    if type(result) is not Execution or result.status != "ok" or result.code != "OK":
        raise ValueError("sql_result_not_successful")
    if result.row_count > 200:
        raise ValueError("sql_result_over_limit")
    return frame_from_rows(result.columns, result.rows)


def load_sql(path: Path) -> pd.DataFrame:
    result = execute_sql(path, DEMO_SQL, ("Customer",))
    return frame_from_execution(result)
