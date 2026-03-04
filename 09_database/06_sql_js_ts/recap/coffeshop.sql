-- Zuesrt löschen wir die Tabellen, falls es existiert.
DROP TABLE IF EXISTS customer_orders_items;
DROP TABLE IF EXISTS customer_orders;
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS customer;


--=============================
-- Tabelle für Kunden
CREATE TABLE customer (
   customer_id SERIAL PRIMARY KEY,
   customer_name VARCHAR(100) NOT NULL
   
);

--=============================
-- Table products
--=============================

CREATE TABLE product (
   product_id SERIAL PRIMARY KEY,
   product_name VARCHAR(100) NOT NULL,
   product_price NUMERIC(6,2),  CHECK(product_price >= 0),
   product_stock INTEGER NOT NULL CHECK(product_stock >= 0) DEFAULT 0,
   product_type VARCHAR(50)

   
);

--=============================
-- Tabelle Bestellung von einem Kunden
--  Jede Bestellung bekommt hier einen "Stempel" mit Zeit und Kunde.
--=============================
CREATE TABLE customer_orders (
   customer_order_id SERIAL PRIMARY KEY,
   customer_id INTEGER REFERENCES customer(customer_id),
   -- Ein Zeitstempel hilft uns zu wissen, wann das Tier registriert wurde
    created_at DATE DEFAULT NOW()
);

--=============================
-- JOIN Tabelle, ohne eigene ID
-- Bei größeren Projekten kann man PRIMARY KEY(customer_order_item, product_id)
--=============================

CREATE TABLE customer_orders_items (
   customer_order_id INTEGER REFERENCES customer_orders(customer_order_id) ON DELETE CASCADE,
   product_id INTEGER REFERENCES product(product_id),
   quantity INTEGER DEFAULT 1
);


--================================
-- insert customer
--==================================
INSERT INTO customer(customer_name) VALUES ('David'), ('Stine'), ('Oli'), ('Virginia'), ('Sandra'), ('Isabelle'), ('Antonio');
--================================
-- insert products
-- ===================================
 INSERT INTO product (product_name, product_price, product_stock, product_type) 
 VALUES
    ('Latte', 2.50, 100, 'coffee'),
    ('Cappuccino', 1.90, 100, 'coffee'),
    ('Dulce de Leche Latte', 20.50, 100, 'coffee'),
    ('Americano', 3.50, 100, 'coffee'),
    ('Iced Americano', 0.50, 100, 'iced coffee'),
    ('Mocha', 50.00, 100, 'coffee'),
    ('Caramel Macchiato', 3.20, 100, 'coffee'),
    ('Iced Mocha', 2.50, 100, 'iced coffee'),
    ('White Mocha', 2.50, 0, NULL),
    ('Vanilla Latte', 2.50, 100, 'tea'),
    ('Flat White', 2.50, 100, 'tea'),
    ('Espresso', 2.50, 100, 'coffee'),
    ('Espresso Macchiato', 0.90, 0, 'coffee'),
    ('Espresso Con Panna', 1.50, 100, 'coffee'),
    ('Cortado', 3.50, 100, 'coffee'),
    ('Four Milk Cake', 4.50, 100, 'dessert'),
    ('Berry Pie', 5.50, 0, 'dessert'),
    ('Bagel', 2.50, 100, 'dessert'),
    ('Filled Donut', 6.50, 100, 'donut'),
    ('Four Cheese Scone', 7.50, 100, 'sandwich'),
    ('Carrot Walnut Muffin', 8.50, 100, 'muffin'),
    ('Croissant', 9.50, 100, 'donut'),
    ('Cheese Bread', 11.50, 100, 'sandwich'),
    ('Praline Cake', 12.50, 100, 'sandwich'),
    ('Lemon Cake', 22.50, 100, NULL),
    ('Chocolate Chip Muffin', 33.50, 100, 'muffin'),
    ('Blueberry Muffin', 454.50, 10, 'muffin');
