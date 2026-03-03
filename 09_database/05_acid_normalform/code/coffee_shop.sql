DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS customer;
-- ==================================
-- Customer table
-- ==================================

CREATE TABLE customer (
   customer_id SERIAL PRIMARY KEY,
   customer_name VARCHAR(100) NOT NULL,
   email VARCHAR(100) NOT NULL UNIQUE
   
);
-- ==================================
-- Product table
-- ==================================
CREATE TABLE product (
   product_id SERIAL PRIMARY KEY,
   product_name VARCHAR(100) NOT NULL,
   product_price NUMERIC(10,2) CHECK(product_price > 0),
   product_stock INTEGER CHECK(product_stock > 0) DEFAULT 0,
   product_type VARCHAR(100) NOT NULL,
   emoji VARCHAR(50)

);
CREATE TABLE orders(
   order_id SERIAL PRIMARY KEY,
   -- Wir bauen eine Referenz zu der Tabelle Customer
   customer_id INTEGER REFERENCES customer(customer_id) ON DELETE CASCADE,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
-- Bestellposition der Produkten 
CREATE TABLE order_items(
   order_item_id SERIAL PRIMARY KEY,
   -- Wir bauen eine Referenz zu der Tabelle Customer
   product_id INTEGER REFERENCES product(product_id) ON DELETE CASCADE,
   order_id INTEGER REFERENCES orders(order_id) ON DELETE CASCADE,
   quantity INTEGER NOT NULL CHECK(quantity >= 0),
   --- saved
   price_snapshot NUMERIC(10,2) NOT NULL,
   saved_product_name VARCHAR(100) NOT NULL,
   emoji VARCHAR(50)
    
);
