-- Kunden anlegen
--================================
-- insert customer
--==================================
-- INSERT INTO customer(customer_name, email) VALUES ('David', 'david@test.de'), ('Stine', 'stine@test.de'), ('Oli', 'oli@test.de'), ('Virginia', 'virginia@test.de'), ('Sandra', 'sandra@test.de'), ('Isabelle', 'isabelle@test.de'), ('Antonio', 'antonio@test.de');
--================================


-- #######################
--================================
-- insert products
-- ===================================
/* 
 INSERT INTO product (product_name, product_price, product_stock, product_type, emoji) VALUES ('Butter Croissant', 199, 100, 'Backlery', '🥐'), ('Latte Macchiato', 3.50, 50, 'drink', '☕'), ('Ethiopian Yirgacheffe Beans (250g)', 18.50, 45, 'Coffee Beans', '🫘'),('Colombian Supremo Dark Roast (500g)', 24.00, 30, 'Coffee Beans', '☕'),('Ceramic Pour-Over Dripper', 22.99, 15, 'Equipment', '☕'), ('Gooseneck Electric Kettle', 85.00, 10, 'Equipment', '🫖'),('Double-Walled Espresso Glass Set', 19.50, 25, 'Glassware', '🥃'),
('Handheld Milk Frother', 12.00, 50, 'Equipment', '🌪️'),('Barista Grade Oat Milk (1L)', 4.50, 120, 'Ingredients', '🥛'),('Organic Madagascar Vanilla Syrup', 14.99, 40, 'Ingredients', '🍯'),('French Press Coffee Maker (8-Cup)', 35.00, 12, 'Equipment', '☕'), ('Manual Burr Coffee Grinder', 45.99, 20, 'Equipment', '⚙️'),('Butter Croissant (Freshly Baked)', 3.50, 60, 'Pastry', '🥐'), ('Pain au Chocolat', 4.20, 45, 'Pastry', '🍫'),('Blueberry Muffin with Crumble', 3.80, 35, 'Pastry', '🧁'),('Matcha Green Tea Powder (50g)', 22.00, 18, 'Tea', '🍵'),('Earl Grey Loose Leaf Tea', 12.50, 22, 'Tea', '🍃'),
('Reusable Bamboo Coffee Cup', 15.00, 80, 'Merchandise', '🥤'), ('Stainless Steel Milk Pitcher (600ml)', 18.00, 30, 'Equipment', '🥛'), ('Decaf Swiss Water Process Beans (250g)', 19.50, 15, 'Coffee Beans', '🌙'),
('Caramel Macchiato Drizzle Sauce', 9.99, 25, 'Ingredients', '🍮'), ('Signature Coffee Shop T-Shirt', 25.00, 50, 'Merchandise', '👕'), ('Avocado Sourdough Toast with Poached Egg', 12.50, 20, 'Breakfast', '🥑'),
('Classic Egg & Bacon Breakfast Muffin', 8.90, 25, 'Breakfast', '🍳'), ('Greek Yogurt with Granola & Fresh Berries', 7.50, 15, 'Breakfast', '🍓'), ('Fluffy Pancakes with Maple Syrup', 10.00, 12, 'Breakfast', '🥞'),
('Smoked Salmon & Cream Cheese Bagel', 11.50, 18, 'Breakfast', '🥯');
 */

 -- Sandra 
 --INSERT INTO orders(customer_id) VALUES (5); 
 --
 --INSERT INTO order_items(product_id, order_id, quantity,price_snapshot, saved_product_name, emoji) VALUES (1, 1,1,199.00,'Butter Croissant','🥐' ), (2,  1, 1, 3.50, 'Latte Macchiato ','☕' );

-- Suchen wir in der DB nach dem Wort *Beans*;
 SELECT * FROM product WHERE product_name  LIKE '%Beans%';

-- Gesamte Rechnung anzeigen lassen
-- ? customer- Nein, ? product- Nein, ? order_item- Nein
SELECT order_id, SUM(quantity * price_snapshot) AS total
FROM order_items
WHERE order_id= 1
GROUP BY order_id;

---  Details der Bestellung anzeigen lassen
-- order_item := oi
-- customer := c
-- product := o
SELECT order_item_id,  oi.product_id, oi.saved_product_name, oi.price_snapshot
FROM order_items oi;
-- JOIN
-- 
-- Wie viele Produktypen hat den Coffeeshop?
SELECT product_type, COUNT(*) AS total_types -- was erwarten wir
FROM product -- in welchen Tabellen?
GROUP BY product_type -- gruppieren lassen
ORDER BY total_types DESC; -- sortieren lassen

--
SELECT product_type AS total_types -- was erwarten wir
FROM product -- in welchen Tabellen?
GROUP BY product_type -- gruppieren lassen
ORDER BY total_types DESC; -- sortieren lassen

