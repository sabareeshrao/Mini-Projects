import re
from dataclasses import dataclass

from business_glossary.catalog import tokens


@dataclass(frozen=True)
class Option:
    id: str
    label: str
    resolved_question: str


@dataclass(frozen=True)
class Rule:
    id: str
    examples: tuple[str, ...]
    question: str
    options: tuple[Option, ...]


BEST = Rule("best_customers", ("Who are our best customers?", "Best customers?", "Top customers?"),
    "Do you mean highest total line revenue or most invoices?", (
        Option("top_revenue", "Top five by line revenue (cents); ties by ID",
               "Which five purchasing customers rank highest by total line revenue in cents? Group by Invoice.CustomerId and break ties by ID."),
        Option("top_invoices", "Top five by invoice count; ties by ID",
               "Which five purchasing customers have the highest invoice count? Group by Invoice.CustomerId and break ties by ID."),
    ))


POPULAR = Rule("popular_genres", ("What are our most popular genres?", "Most popular genres?"),
    "Do you mean the most catalog tracks or the most units sold?", (
        Option("genre_catalog", "Top five by catalog tracks; ties by name",
               "Which five genres have the most catalog tracks? Break ties by genre name."),
        Option("genre_units", "Top five by purchased units; ties by name",
               "Which five genres have the most tracks sold? Break ties by genre name."),
    ))


RECENT = Rule("recent_sales", ("How are recent sales doing?", "Recent sales?"),
    "What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?", (
        Option("revenue_30", "Line revenue (cents), last 30 dataset days",
               "What was line revenue in cents during the last 30 dataset days, including the latest date?"),
        Option("count_30", "Invoice count, last 30 dataset days",
               "What was the invoice count during the last 30 dataset days, including the latest date?"),
        Option("revenue_90", "Line revenue (cents), last 90 dataset days",
               "What was line revenue in cents during the last 90 dataset days, including the latest date?"),
        Option("count_90", "Invoice count, last 90 dataset days",
               "What was the invoice count during the last 90 dataset days, including the latest date?"),
    ))


COMPARE = Rule("compare_revenue", ("Compare revenue", "Compare our revenue"),
    "Compare the latest and previous calendar year, or the latest and previous calendar month?", (
        Option("compare_year", "Latest calendar year vs previous calendar year",
               "Compare line revenue in cents for the latest calendar year and previous year in the data, by year."),
        Option("compare_month", "Latest calendar month vs previous calendar month",
               "Compare line revenue in cents for the latest calendar month and previous month in the data, by month."),
    ))


RULES = (BEST, POPULAR, RECENT, COMPARE)


def find_rule(question: str) -> Rule | None:
    if not re.fullmatch(r"[A-Za-z ?!.]+", question):
        return None
    words = tokens(question)
    return next((rule for rule in RULES if any(words == tokens(q) for q in rule.examples)), None)


def vague_recent(question: str) -> bool:
    words = set(tokens(question))
    recent = bool(words & {"recent", "recently"})
    explicit = bool(re.search(r"\b[1-9][0-9]* (?:dataset )?(?:days?|weeks?|months?|years?|quarters?)\b", question.casefold()))
    return recent and not explicit
