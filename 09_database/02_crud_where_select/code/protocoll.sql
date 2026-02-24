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
  DROP DATABASE "test-1";


-- #### CRUD Tabelle Ebene
-- Tabelle erstellen (CREATE)
CREATE TABLE dein_user (
   id SERIAL PRIMARY KEY,
   name VARCHAR(100) NOT NULL,
   age INTEGER NOT NULL CHECK (age >0)

);
-- Tabellen lesen (READ)
SELECT * FROM my_user;
SELECT name FROM my_user;

-- ### Daten Ebene
-- Daten fügen ind Tabelle my_user ein.
test1=# INSERT INTO my_user (name, age ) VALUES('Sandra', 18);