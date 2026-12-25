import json
from datetime import date

from prompt_controls.provider import Reply
from sql_draft.fixtures import FixtureClient
from .rules import RULES


REVENUE = "SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)"
INVOICES = "COUNT(DISTINCT Invoice.InvoiceId)"
LINE_JOIN = "FROM Invoice JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId"
GENRE_JOIN = "FROM Genre JOIN Track ON Genre.GenreId = Track.GenreId"


FIXED_DRAFTS = {
    "top_revenue": (f"SELECT Invoice.CustomerId, {REVENUE} AS revenue_cents {LINE_JOIN} GROUP BY Invoice.CustomerId ORDER BY revenue_cents DESC, Invoice.CustomerId LIMIT 5",
                    "Rank purchasing customer IDs by line revenue cents, breaking ties by ID."),
    "top_invoices": (f"SELECT Invoice.CustomerId, {INVOICES} AS invoice_count FROM Invoice GROUP BY Invoice.CustomerId ORDER BY invoice_count DESC, Invoice.CustomerId LIMIT 5",
                     "Rank purchasing customer IDs by distinct invoices, breaking ties by ID."),
    "genre_catalog": (f"SELECT Genre.Name, COUNT(DISTINCT Track.TrackId) AS track_count {GENRE_JOIN} GROUP BY Genre.GenreId, Genre.Name ORDER BY track_count DESC, Genre.Name LIMIT 5",
                      "Count catalog tracks by genre, ordering ties by genre name."),
    "genre_units": (f"SELECT Genre.Name, SUM(InvoiceLine.Quantity) AS units_sold {GENRE_JOIN} JOIN InvoiceLine ON Track.TrackId = InvoiceLine.TrackId GROUP BY Genre.GenreId, Genre.Name ORDER BY units_sold DESC, Genre.Name LIMIT 5",
                    "Rank genres by purchased quantities, ordering ties by genre name."),
}


def period_draft(choice: str, anchor: str) -> tuple[str, str]:
    latest = date.fromisoformat(anchor).isoformat()
    metric, days = choice.split("_")
    expression, source, unit = (REVENUE, LINE_JOIN, "revenue_cents") if metric == "revenue" else (INVOICES, "FROM Invoice", "invoice_count")
    sql = f"SELECT {expression} AS {unit} {source} WHERE date(Invoice.InvoiceDate) > date('{latest}', '-{days} days') AND date(Invoice.InvoiceDate) <= date('{latest}')"
    return sql, f"Use the last {days} dataset days ending {latest} for {unit}."


def compare_draft(choice: str, anchor: str) -> tuple[str, str]:
    latest = date.fromisoformat(anchor).isoformat()
    unit, width = ("year", 4) if choice == "compare_year" else ("month", 7)
    period = f"substr(Invoice.InvoiceDate, 1, {width})"
    sql = f"SELECT {period} AS period, {REVENUE} AS revenue_cents {LINE_JOIN} WHERE date(Invoice.InvoiceDate) >= date('{latest}', 'start of {unit}', '-1 {unit}') AND date(Invoice.InvoiceDate) <= date('{latest}') GROUP BY {period} ORDER BY period"
    return sql, f"Compare the latest and previous calendar {unit} in available data."


class ResolvedFixture:
    mode = "SCRIPTED_CLARIFICATION"

    def complete(self, messages):
        data = json.loads(messages[-1]["content"])
        option = next((o for rule in RULES for o in rule.options if o.resolved_question == data["question"]), None)
        if option is None:
            return FixtureClient().complete(messages)
        if option.id in FIXED_DRAFTS:
            sql, explanation = FIXED_DRAFTS[option.id]
        elif option.id.startswith("compare_"):
            sql, explanation = compare_draft(option.id, data["latest_date"])
        else:
            sql, explanation = period_draft(option.id, data["latest_date"])
        payload = {"sql": sql, "reasoning": explanation, "needs_clarification": False, "clarifying_question": None}
        return Reply(json.dumps(payload), None)
