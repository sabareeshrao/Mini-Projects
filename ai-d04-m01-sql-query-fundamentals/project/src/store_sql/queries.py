QUERIES: dict[str, str] = {
    "customers": """SELECT id, name, city
        FROM customers ORDER BY id""",
    "city": """SELECT id, name
        FROM customers WHERE city = ? ORDER BY id""",
    "recent": """SELECT id, ordered_on
        FROM orders ORDER BY ordered_on DESC, id
        LIMIT 2""",
    "unknown-city": """SELECT id, name, city
        FROM customers WHERE city IS NULL ORDER BY id""",
    "orders": """SELECT c.name, o.id AS order_id, o.ordered_on
        FROM customers AS c
        INNER JOIN orders AS o ON c.id = o.customer_id
        ORDER BY o.id""",
    "left-join": """SELECT c.name, o.id AS order_id
        FROM customers AS c
        LEFT JOIN orders AS o ON c.id = o.customer_id
        ORDER BY c.id, o.id""",
    "counts": """SELECT c.name, COUNT(o.id) AS order_count
        FROM customers AS c
        LEFT JOIN orders AS o ON c.id = o.customer_id
        GROUP BY c.id, c.name ORDER BY c.id""",
    "revenue": """SELECT c.name,
        COALESCE(SUM(i.quantity * i.unit_price_cents), 0) AS revenue_cents
        FROM customers AS c
        LEFT JOIN orders AS o ON c.id = o.customer_id
        LEFT JOIN order_items AS i ON o.id = i.order_id
        GROUP BY c.id, c.name ORDER BY c.id""",
    "high-revenue": """SELECT c.name,
        SUM(i.quantity * i.unit_price_cents) AS revenue_cents
        FROM customers AS c
        INNER JOIN orders AS o ON c.id = o.customer_id
        INNER JOIN order_items AS i ON o.id = i.order_id
        GROUP BY c.id, c.name
        HAVING SUM(i.quantity * i.unit_price_cents) >= 2000
        ORDER BY c.id""",
    "date-revenue": """SELECT c.name,
        SUM(i.quantity * i.unit_price_cents) AS revenue_cents
        FROM customers AS c
        INNER JOIN orders AS o ON c.id = o.customer_id
        INNER JOIN order_items AS i ON o.id = i.order_id
        WHERE o.ordered_on >= ? AND o.ordered_on < ?
        GROUP BY c.id, c.name ORDER BY c.id""",
}
