--CREATE DATABASE test2;

CREATE TABLE products (
   product_id SERIAL PRIMARY KEY,
   item VARCHAR(100) NOT NULL,
   model VARCHAR(100) NOT NULL, 
   storage VARCHAR(50)NOT NULL, 
   year INTEGER CHECK  (year > 1999),
   price DECIMAL (10,2) CHECK (price > 0)
);

--INSERT INTO products (item, model,storage, year, price) VALUES ('MacBook', 'iPhone 15 Pro', '128GB', 2008, 931.40);

