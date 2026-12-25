from dataclasses import dataclass


@dataclass(frozen=True)
class Case:
    id: str
    category: str
    question: str
    gold_sql: str | None
    order_sensitive: bool = False
    clarification: str | None = None
    clarified_question: str | None = None
    resolved_gold_sql: str | None = None


CASES: tuple[Case, ...] = (
    Case("S01", "single_table",
        "How many tracks are in the catalog?",
        """SELECT COUNT(*) AS track_count FROM Track"""),
    Case("S02", "single_table",
        "How many customer records are there?",
        """SELECT COUNT(*) AS customer_count FROM Customer"""),
    Case("S03", "single_table",
        "List the first five genres by genre ID.",
        """SELECT GenreId, Name FROM Genre
           ORDER BY GenreId LIMIT 5""", True),
    Case("S04", "single_table",
        "List the five latest invoice IDs and dates, newest first; break ties by ID.",
        """SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice
           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5""", True),
    Case("S05", "single_table",
        "How many tracks last more than ten minutes?",
        """SELECT COUNT(*) AS track_count FROM Track
           WHERE Milliseconds > 600000"""),
    Case("S06", "single_table",
        "How many distinct known customer countries exist?",
        """SELECT COUNT(DISTINCT Country) AS country_count FROM Customer"""),
    Case("S07", "single_table",
        "How many tracks have no composer value?",
        """SELECT COUNT(*) AS missing_composer_count FROM Track
           WHERE Composer IS NULL"""),
    Case("S08", "single_table",
        "How many invoices have Canada as their billing country?",
        """SELECT COUNT(*) AS invoice_count FROM Invoice
           WHERE BillingCountry = 'Canada'"""),
    Case("S09", "single_table",
        "How many albums are in the catalog?",
        """SELECT COUNT(*) AS album_count FROM Album"""),
    Case("S10", "single_table",
        "What is the sum of billed invoice totals in integer cents?",
        """SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents
           FROM Invoice"""),
    Case("J01", "join_aggregation",
        "Which five customer countries have the most customers? Break ties alphabetically.",
        """SELECT Country, COUNT(*) AS customer_count FROM Customer
           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5""", True),
    Case("J02", "join_aggregation",
        "Which five genres contain the most tracks? Break ties by genre name.",
        """SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count
           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId
           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5""", True),
    Case("J03", "join_aggregation",
        "Which five artist IDs have the most albums? Break ties by ID.",
        """SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count
           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId
           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5""", True),
    Case("J04", "join_aggregation",
        "How many tracks belong to each media type? List by media type ID.",
        """SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count
           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId
           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId""", True),
    Case("J05", "join_aggregation",
        "Which five customer IDs have the most invoices? Break ties by ID.",
        """SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count
           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId
           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5""", True),
    Case("J06", "join_aggregation",
        "Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.",
        """SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents
           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId
           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId
           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5""", True),
    Case("J07", "join_aggregation",
        "Which five genres generate the most line revenue in cents? Break ties by genre name.",
        """SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents
           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId
           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId
           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5""", True),
    Case("J08", "join_aggregation",
        "Which five track IDs sold the most units? Break ties by track ID.",
        """SELECT t.TrackId, SUM(l.Quantity) AS units_sold
           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId
           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5""", True),
    Case("J09", "join_aggregation",
        "How many catalog tracks have no invoice line?",
        """SELECT COUNT(*) AS unsold_tracks
           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId
           WHERE l.InvoiceLineId IS NULL"""),
    Case("J10", "join_aggregation",
        "Which customer IDs have at least eight invoices? List by customer ID.",
        """SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count
           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId
           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId""", True),
    Case("J11", "join_aggregation",
        "How many invoice totals differ from their summed line revenue in cents?",
        """SELECT COUNT(*) AS mismatch_count FROM (
           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId
           GROUP BY i.InvoiceId, i.Total
           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))"""),
    Case("J12", "join_aggregation",
        "How many customers are assigned to each employee? List by employee ID.",
        """SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count
           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId
           GROUP BY e.EmployeeId ORDER BY e.EmployeeId""", True),
    Case("T01", "time_comparison",
        "Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.",
        """SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count
           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN
           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))
           GROUP BY year ORDER BY year""", True),
    Case("T02", "time_comparison",
        "Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.",
        """SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents
           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId
           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))
           GROUP BY year ORDER BY year""", True),
    Case("T03", "time_comparison",
        "Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.",
        """SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count
           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')
           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')
           GROUP BY month ORDER BY month""", True),
    Case("T04", "time_comparison",
        "Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.",
        """SELECT g.Name AS genre,
           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,
           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents
           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId
           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId
           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5""", True),
    Case("T05", "time_comparison",
        "Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.",
        """SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice
           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)
           UNION ALL
           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice
           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')"""),
    Case("A01", "ambiguous", "Who are our best customers?", None, True,
        clarification="Do you mean highest total line revenue or most invoices?",
        clarified_question="Which five customer IDs have the highest total line revenue in cents? Break ties by ID.",
        resolved_gold_sql="""SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents
           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId
           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5"""),
    Case("A02", "ambiguous", "What are our most popular genres?", None, True,
        clarification="Do you mean the most catalog tracks or the most units sold?",
        clarified_question="Which five genres sold the most units? Break ties by genre name.",
        resolved_gold_sql="""SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold
           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId
           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId
           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5"""),
    Case("A03", "ambiguous", "How are recent sales doing?", None, True,
        clarification="What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?",
        clarified_question="What was line revenue in cents during the last 30 dataset days, including the latest date?",
        resolved_gold_sql="""SELECT SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents
           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId
           WHERE date(i.InvoiceDate) > date(:latest_date, '-30 days') AND date(i.InvoiceDate) <= date(:latest_date)"""),
)
