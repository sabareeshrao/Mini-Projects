import json

from prompt_controls.messages import Message
from prompt_controls.provider import Reply
from .provider import ProviderError


CASES = {
    "Q01": ("How many registered customers?", "SELECT COUNT(DISTINCT Customer.CustomerId) AS customer_count FROM Customer"),
    "Q02": ("How many catalog tracks?", "SELECT COUNT(DISTINCT Track.TrackId) AS track_count FROM Track"),
    "Q03": ("What is the invoice count?", "SELECT COUNT(DISTINCT Invoice.InvoiceId) AS invoice_count FROM Invoice"),
    "Q04": ("How many tracks sold?", "SELECT SUM(InvoiceLine.Quantity) AS tracks_sold FROM InvoiceLine"),
    "Q05": ("How many purchasing customers?", "SELECT COUNT(DISTINCT Invoice.CustomerId) AS purchasing_customers FROM Invoice"),
    "Q06": ("What is total revenue?", "SELECT SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM InvoiceLine"),
    "Q07": ("Revenue by genre", "SELECT Genre.Name, SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM InvoiceLine JOIN Track ON InvoiceLine.TrackId = Track.TrackId JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name"),
    "Q08": ("Revenue by customer country", "SELECT Customer.Country, SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) AS revenue_cents FROM InvoiceLine JOIN Invoice ON InvoiceLine.InvoiceId = Invoice.InvoiceId JOIN Customer ON Invoice.CustomerId = Customer.CustomerId GROUP BY Customer.Country"),
    "Q09": ("Invoice count in the latest year", "SELECT COUNT(DISTINCT Invoice.InvoiceId) AS invoice_count FROM Invoice WHERE date(Invoice.InvoiceDate) >= '2025-01-01' AND date(Invoice.InvoiceDate) < '2026-01-01'"),
    "Q10": ("Average order value", "SELECT 1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0) AS average_order_cents FROM InvoiceLine"),
}


EXPLANATIONS = {
    "Q01": "Count distinct registered customer IDs.",
    "Q02": "Count distinct catalog track IDs, including unsold tracks.",
    "Q03": "Count distinct invoice IDs.",
    "Q04": "Sum purchased quantities on invoice lines.",
    "Q05": "Count distinct customer IDs on invoices.",
    "Q06": "Sum quantity times integer-cent line price.",
    "Q07": "Join invoice lines to tracks and genres, then sum line revenue by genre.",
    "Q08": "Join lines through invoices to customers and group revenue by registered country.",
    "Q09": "Count invoices during the dataset's latest calendar year (2025).",
    "Q10": "Divide integer-cent line revenue by distinct invoice count.",
}


class FixtureClient:
    mode = "SCRIPTED_FIXTURE"

    def complete(self, messages: list[Message]) -> Reply:
        data = json.loads(messages[-1]["content"])
        question = data["question"]
        match = next((key for key, (q, _) in CASES.items() if q == question), None)
        if match is None:
            raise ProviderError("No scripted reply for this question; use --live or a listed case.")
        if question == CASES["Q09"][0] and data["latest_date"] != "2025-12-22":
            raise ProviderError("Date fixture requires the pinned Chinook snapshot.")
        payload = {"sql": CASES[match][1], "reasoning": EXPLANATIONS[match],
                   "needs_clarification": False, "clarifying_question": None}
        return Reply(json.dumps(payload), None)
