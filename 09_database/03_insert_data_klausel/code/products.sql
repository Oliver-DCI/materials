-- https://lost-at-sql.therobinlord.com/
-- https://sql-island.informatik.uni-kl.de/
-- https://www.sqlnoir.com/blog/games-to-learn-sql
-- https://codepip.com/games/querymon/
--INSERT INTO test_produkte(name, preis) VALUES('Fanta', 1.80), ('Mokka Caffee', 1.90),('Pepsi', 3.30),('Grüne Tee', 2.00), ('xxxxxx', 1.99);
--DELETE FROM test_produkte WHERE id = 28;
--SELECT * FROM test_produkte;

-- #### Alle Produkte, die den Wert false haben, zum true ändern

UPDATE test_produkte SET verified = true WHERE verified = false;

-- ### Produkte anzeigen lassen, die zwischen 2.00 bis 5.00 kosten
SELECT name, preis FROM test_produkte WHERE preis >= 2 AND preis <= 5;
/* 
UPDATE 0
    name     | preis 
-------------+-------
 Kakao       |  2.10
 Caffee      |  2.50
 Espresso    |  2.50
 Coca cola   |  3.57
 Kräuter Tee |  2.00
 Pepsi       |  3.30
 Grüne Tee   |  2.00
(7 rows)
 */

-- ## Limits
SELECT name FROM test_produkte  limit 1;