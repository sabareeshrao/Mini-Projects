import json
from prompt_controls.provider import Reply
from sql_draft.fixtures import CASES
from sql_draft.provider import ProviderError
from sql_clarify.fixture import ResolvedFixture


GOOD = CASES["Q01"][1]
INVENTED = "SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer"
BAD_AGGREGATE = "SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer"


SCRIPTS = {
    "clean": (GOOD,), "column_repair": (INVENTED, GOOD),
    "database_repair": (BAD_AGGREGATE, GOOD),
    "exhaust": (INVENTED,) * 3,
    "last_allowed": (INVENTED, BAD_AGGREGATE, GOOD),
    "unsafe": ("SELECT Customer.Email FROM Customer",) * 3,
    "database_exhaust": (BAD_AGGREGATE,) * 3,
}


class ScriptedProvider:
    mode = "SCRIPTED_FIXTURE"

    def __init__(self, case: str):
        self.case = case
        self.calls = 0

    def complete(self, messages):
        index = self.calls
        self.calls += 1
        if self.case == "resolved":
            return ResolvedFixture().complete(messages)
        if json.loads(messages[-1]["content"])["question"] != CASES["Q01"][0]:
            raise ProviderError("Use the registered customer count question for this fixture.")
        sql = SCRIPTS[self.case][index]
        return Reply(json.dumps(dict(sql=sql, reasoning="Scripted learning fixture.",
                                    needs_clarification=False, clarifying_question=None)), None)
