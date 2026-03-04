-- INSERT INTO customer_orders(customer_id) VALUES(1),(2);
 SELECT * FROM customer_orders;


-- INSERT INTO customer_orders_items(customer_order_id, product_id, quantity) VALUES(1,12, 2);

/* BEGIN;
INSERT INTO customer_orders_items(customer_order_id, product_id, quantity) VALUES(2,9, 2);

UPDATE product
SET product_stock = product_stock - 2
WHERE product_id = 9;
COMMIT;
 */

/* BEGIN;
INSERT INTO customer_orders_items(customer_order_id, product_id, quantity) VALUES(2,27, 10);

UPDATE product
SET product_stock = product_stock - 10
WHERE product_id = 27;
COMMIT;
 */
SELECT * FROM customer_orders_items;

-- Total_summe
-- kunden 2
SELECT coi.quantity, p.product_name, p.product_price*coi.quantity AS total
FROM  product p. -- alias p
JOIN customer_orders_items coi -- alias coi
ON p.product_id = coi.product_id 
JOIN customer_orders co   -- alias co
ON coi.customer_order_id = co.customer_order_id --co und coi
WHERE customer_id = 2; -- Kunde 2

