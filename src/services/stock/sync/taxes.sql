SELECT id, total, currency
FROM orders
WHERE country IN ('FR', 'DE')
  AND refunded = FALSE
ORDER BY id;
