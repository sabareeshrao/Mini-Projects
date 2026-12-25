INSERT INTO customers (id, name, city) VALUES
    (1, 'Ada', 'Austin'),
    (2, 'Ben', NULL),
    (3, 'Cy', 'Austin');

INSERT INTO orders (id, customer_id, ordered_on) VALUES
    (10, 1, '2025-01-15'),
    (11, 1, '2025-02-01'),
    (12, 2, '2025-02-10');

INSERT INTO order_items (id, order_id, product, quantity, unit_price_cents) VALUES
    (100, 10, 'Notebook', 2, 500),
    (101, 10, 'Pen', 1, 300),
    (102, 11, 'Bag', 1, 2500),
    (103, 12, 'Pen', 3, 300);
