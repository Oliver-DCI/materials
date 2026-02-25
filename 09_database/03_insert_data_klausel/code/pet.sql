/* CREATE TABLE pet (
    -- SERIAL erstellt automatisch eine fortlaufende Nummer (1, 2, 3...)
    -- PRIMARY KEY stellt sicher, dass jede ID absolut einzigartig ist
    id SERIAL PRIMARY KEY,

    -- NOT NULL bedeutet: Das Tier MUSS einen Namen haben (keine leeren Felder)
    -- VARCHAR(50) begrenzt die Länge auf 50 Zeichen (Sicherheitsgurt)
    name VARCHAR(50) NOT NULL,

    -- Wir lassen breed (Rasse) optional, aber setzen ein Limit
    breed VARCHAR(50) DEFAULT 'Unknown',

    species VARCHAR(100),
    -- CHECK stellt sicher, dass keine unlogischen Daten (z.B. -5 Jahre)
    -- in die Datenbank gelangen (Datenintegrität)
    age INTEGER CHECK (age >= 0 AND age < 20),

    

    -- DEFAULT false setzt den Wert automatisch auf "nicht verifiziert",
    -- wenn beim Erstellen nichts anderes angegeben wird
    verified BOOLEAN DEFAULT false,

    -- Ein Zeitstempel hilft uns zu wissen, wann das Tier registriert wurde
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
); */
-- INSERT INTO pet (name, breed, species, age) VALUES('Shamte', 'Euro kurzer', 'cat',2), ('Twix', 'Mischling', 'cat', 6), ('Gina', 'Schäfer','dog', 2),('Bello', 'Schäfer', 'dog', 12),
-- ('Dest','??', 'Bird', 2 ); 
--INSERT INTO pet (name, breed, species, age) VALUES('Maya','', 'bird',2);
--SELECT * FROM pet;

-- ## Limit
--SELECT name FROM pet LIMIT 4;

-- =====================================
-- ## Count:= zählen und ASC := umbenennen
-- ================================
SELECT COUNT (*) FROM pet;
SELECT COUNT (*) AS Total_pets FROM pet;

-- =====================================
-- ## COUNT:= zählen und ASC := umbenennen und GROUP BY := sortieren
-- ================================

SELECT breed, COUNT (*) AS Total_breeds FROM pet GROUP BY breed LIMIT 2;

-- =====================================
-- ## ASC := aufsteigen und DESC := absteigen 
-- ## ORDER BY : sortiere nach
-- ================================
SELECT name, age FROM pet ORDER BY age ASC; 
SELECT name, age FROM pet ORDER BY age DESC; 

-- ==============================
-- ## LIMIT: 2
-- ## Nur die ersten 3 Ergebnisse anzeigen
-- Es kommt immer zum Schluss
-- =================================
SELECT name, age FROM pet ORDER BY age DESC LIMIT 3; 


