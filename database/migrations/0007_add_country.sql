ALTER TABLE orders ADD COLUMN country CHAR(2);
UPDATE orders SET country = 'FR';
ALTER TABLE orders ALTER COLUMN country SET NOT NULL;
