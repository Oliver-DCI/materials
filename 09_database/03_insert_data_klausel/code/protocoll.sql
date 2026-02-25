-- ==========================================================
-- ABFRAGEN (QUERIES) AM BEISPIEL 'PRODUCTS'
-- Lernziel: Gezieltes Filtern und Sortieren von Informationen.
-- ==========================================================
-- zum Server verbinden
psql postgres 

-- Wechseln zu unserer DB test1
\c test1

-- Wir lassen uns die ganze Tabelle anzeigen
SELECT * FROM test_produkte;

-- Ich möchte nur die Saplte mit dem Produkten anzeigen lassen
SELECT name FROM test_produkte;

-- Ich möchte sowohl den name als auch den Preis von dem Produkten anzeigen lassen
SELECT name, preis FROM test_produkte;

-- ========================
INSERT INTO test_produkte(name, preis) VALUES('Wasser', 1.80), ('Tee', 1.90),('Coca cola', 3.57),('Kräuter Tee', 2.00);