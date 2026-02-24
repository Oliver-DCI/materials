-- Verbindung zum Server
psql postgres

-- ###### CRUD

-- Eine Datenbank erstellen
CREATE DATABASE "1_class"; -- mit Anführugszeichen bei Kompositer von Wörtern
CREATE DATABASE test1; -- 

\c test1. -- wechseln zum Datenbank test1
\c postgres -- komme ich zur Postgres zurück
\l --- Datenbanken einlesen

ALTER DATABASE test1 RENAME TO "test-1"; -- Datenbank aktualisieren
DROP DATABASE "test-1"; -- Damit kann man eine Datenbank löschen


-- #### CRUD Tabelle Ebene
-- ## 1. Tabelle erstellen (CREATE)
CREATE TABLE my_user (
   id SERIAL PRIMARY KEY,
   name VARCHAR(100) NOT NULL,
   age INTEGER NOT NULL CHECK (age >0)

);
-- ## 2. Tabellen einlesen (READ)
SELECT * FROM my_user;
SELECT name FROM my_user;

-- ##
-- ## 3. neur Spalte hinzufügen
ALTER TABLE my_user ADD COLUMN email VARCHAR(100); 

-- ### Daten Ebene (CRUD)
-- Daten fügen ind Tabelle my_user ein.
-- ## Daten hinzufügen(CREATE)... kreieren eine Zeile
test1=# INSERT INTO my_user (name, age ) VALUES('Sandra', 18);
test1=# INSERT INTO my_user (name, age, email ) VALUES('Thomas', 34, 'thomas@thomas.de');

-- Daten aktualisieren. (UPDATE)
UPDATE my_user SET email = 'sandra@sandra.com' where id =1;
UPDATE my_user SET email = 'jan@jan.com' where id =5;

-- Daten(Zeile) löschen(DELETE)
DELETE FROM my_user WHERE id = 4;
DELETE FROM my_user WHERE name = 'Tommy';


--- ######### Products #################
-- ### Queries
SELECT * FROM test_produkte;  -- Die ganze Tabelle ausgeben lassen.
SELECT * name FROM  test_produkte;  -- Die Spalte name aus der Tabelle ausgeben lassen.
SELECT * name, preis FROM  test_produkte;  -- Die Spalten name, preis aus der Tabelle ausgeben lassen.

-- ## Queries für bestimmte Produkte
SELECT name, preis  FROM test_produkte WHERE id= 6;
-- Wähle die Produkten in der DB, die über 2 Euro konsten 
SELECT name  FROM test_produkte WHERE preis >= 2;
SELECT name  FROM test_produkte WHERE preis >= 1.50 AND preis <= 2.10;
SELECT name  FROM test_produkte WHERE preis >= 1.50 AND preis <= 2.10;

-- ### Produkten ändern
-- Wir ändern den Preis eines Produkts mithilfe seiner Id, es ist der sicherste Weg;
UPDATE test_produkte
SET preis = 2.50
WHERE id = 6;

-- Geändertes Produkt anzeigen lassen
SELECT name, preis  FROM test_produkte WHERE id =6;
--## Spalte verified möchten wir ändern.
UPDATE test_produkte 
SET verified = true,
preis = 2.50
WHERE id= 5;

-- ### Mehrere Zeile ändern
UPDATE test_produkte 
SET verified = false
WHERE preis <= 2;

UPDATE test_produkte 
SET verified = true
WHERE preis >= 2;

-- ## Zeige mir, alle Produkte(name, preis), die den Wert true haben.

SELECT name, preis FROM test_produkte WHERE verified = true;
-- ## Zeige mir, alle Produkte(name, preis), die den Wert false haben.

SELECT name, preis FROM test_produkte WHERE verified = false;

-- ############ DELETE ZEILEN
-- ## Löschen mithilfe einer ID
DELETE FROM test_produkte 
WHERE id = 7;
-- ## Löschen mithilfe eines Namens
DELETE FROM test_produkte 
WHERE name = 'Schwarzer Tee';