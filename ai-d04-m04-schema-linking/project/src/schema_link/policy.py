import re


ALLOWED = {
    "Customer": ("CustomerId", "Country"),
    "Genre": ("GenreId", "Name"),
    "Invoice": ("InvoiceId", "CustomerId", "InvoiceDate", "BillingCountry"),
    "InvoiceLine": ("InvoiceLineId", "InvoiceId", "TrackId", "UnitPrice", "Quantity"),
    "Track": ("TrackId", "GenreId", "Milliseconds", "UnitPrice"),
}


MAX_TABLES = 5
MAX_SAMPLES = 3
MAX_QUESTION_BYTES = 500
MAX_SELECTION_BYTES = 512
MAX_CONTEXT_BYTES = 16_000


def quote(name: str) -> str:
    if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", name):
        raise ValueError("Invalid SQL identifier.")
    return f'"{name}"' 


def placeholders(values: tuple[str, ...]) -> str:
    return ", ".join("?" for _ in values)
