-- SELECT price FROM products ORDER BY  price DESC; -- too much und es wird nur die Preise angezeigt
--SELECT item, price FROM products ORDER BY  price DESC LIMIT 20; -- 
-- SELECT item, price FROM products  LIMIT 20 DESC  ORDER BY ; -- es Geht nicht hier

-- SELECT item, price FROM products ORDER BY  price ASC LIMIT 10; -- 

-- ## Wie viele Modelle haben wir und lass uns mal nach Modells sortieren
-- SELECT model  FROM products GROUP BY  model;

/* 
        model         
----------------------
 iMac 24
 iPad Air
 AirPods Pro
 Apple Watch Series 9
 iPad Pro
 MacBook Pro 14
 MacBook Air M2
 iPhone 14
 iPhone 15 Pro
(9 rows)
 */
--SELECT model, COUNT(*) AS Total_models FROM products GROUP BY  model;

/* 
       model         | total_models 
----------------------+--------------
 iMac 24              |           84
 iPad Air             |           81
 AirPods Pro          |          116
 Apple Watch Series 9 |           99
 iPad Pro             |           97
 MacBook Pro 14       |          109
 MacBook Air M2       |           88
 iPhone 14            |           86
 iPhone 15 Pro        |           89
(9 rows)

 */

 -- ## Wie viele Produkte haben wir im Sortiment?
 SELECT COUNT(*) AS Total_products FROM  products;

 SELECT product_id, item FROM  products WHERE product_id=1000;
/* 
test2=# \i protocoll.sql
 product_id |  item  
------------+--------
       1000 | iPhone
(1 row)
 */

 SELECT * FROM products; 