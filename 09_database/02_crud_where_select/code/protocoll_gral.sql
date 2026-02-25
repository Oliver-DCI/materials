-- ==========================================================
-- EINFÜHRUNG: DATENBANK- & SERVER-VERWALTUNG
-- Lernziel: Verbindung aufbauen und die "Container" (DBs) verwalten.
-- ==========================================================

-- Verbindung zum PostgreSQL-Server herstellen
psql postgres

-- Datenbank erstellen (CREATE)
-- Wichtig: Namen mit Sonderzeichen oder Großbuchstaben in "Anführungszeichen" setzen.
CREATE DATABASE "1_class"; 
CREATE DATABASE test1; 

-- Navigation und Übersicht (Meta-Befehle)
\c test1    -- 'Connect': Wechselt in die Datenbank 'test1'
\c postgres -- Zurück zur Standard-Datenbank
\l          -- 'List': Zeigt alle existierenden Datenbanken an

-- Struktur anpassen (UPDATE) & Löschen (DELETE)
ALTER DATABASE test1 RENAME TO "test-1"; 
DROP DATABASE "test-1"; -- Achtung: Löscht alle enthaltenen Tabellen unwiderruflich!

-- ==========================================================
-- TABELLEN-EBENE (Struktur/Schema)
-- Lernziel: Datentypen und Integritätsregeln definieren.
-- ==========================================================

-- Tabelle erstellen mit "Constraints" (Einschränkungen für die Datenintegrität)
CREATE TABLE my_user (
   id SERIAL PRIMARY KEY,      -- EINDEUTIGKEIT: Automatische Nummerierung
   name VARCHAR(100) NOT NULL, -- INTEGRITÄT: Name darf nicht leer sein
   age INTEGER NOT NULL CHECK (age > 0) -- INTEGRITÄT: Alter muss logisch sein
);

-- Struktur lesen
-- Frage: Was passiert, wenn wir versuchen, ein Alter von -5 einzugeben?
SELECT * FROM my_user;

-- Struktur ändern: Eine neue Eigenschaft (Spalte) hinzufügen
ALTER TABLE my_user ADD COLUMN email VARCHAR(100); 

-- ==========================================================
-- DATEN-EBENE (CRUD Operationen)
-- Lernziel: Datensätze manipulieren und filtern.
-- ==========================================================

-- 1. CREATE: Neue Datensätze (Zeilen) einfügen
INSERT INTO my_user (name, age) VALUES ('Sandra', 18);
INSERT INTO my_user (name, age, email) VALUES ('Thomas', 34, 'thomas@thomas.de');

-- 2. UPDATE: Bestehende Daten sicher ändern
-- WICHTIG: Immer 'WHERE' nutzen, sonst ändern wir ALLE User!
UPDATE my_user SET email = 'sandra@sandra.com' WHERE id = 1;

-- 3. DELETE: Datensätze entfernen
-- Warum ist das Löschen über die ID sicherer als über den Namen?
DELETE FROM my_user WHERE id = 4;

-- ==========================================================
-- ABFRAGEN (QUERIES) AM BEISPIEL 'PRODUCTS'
-- Lernziel: Gezieltes Filtern und Sortieren von Informationen.
-- ==========================================================

-- Alle Spalten anzeigen (Vorsicht bei großen Tabellen!)
SELECT * FROM test_produkte;

-- Projektion: Nur bestimmte Spalten wählen (spart Ressourcen)
SELECT name, preis FROM test_produkte;

-- Filtern mit logischen Operatoren (WHERE)
-- Vergleich: >, <, >=, <=, =
SELECT name FROM test_produkte WHERE preis >= 2;

-- Bereichsabfragen mit AND
SELECT name FROM test_produkte WHERE preis >= 1.50 AND preis <= 2.10;

-- Massen-Update: Mehrere Zeilen gleichzeitig basierend auf Bedingungen ändern
-- Setzt 'verified' auf true für alle Produkte ab 2 Euro
UPDATE test_produkte 
SET verified = true 
WHERE preis >= 2;

-- Filtern nach Booleans (Wahrheitswerten)
SELECT name, preis FROM test_produkte WHERE verified = true;
