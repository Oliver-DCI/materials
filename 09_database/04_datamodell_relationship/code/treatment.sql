-- ========================================
-- Tierarzpraxis
-- =======================================
-- ## 1. Tabelle für Besitzer (id, name, email) erstellen
-- ## 1.1 Datensatze hinzufügen

-- ## 2. Tabelle für Haustiere (id, name, breed, especies, verified )
CREATE TABLE pet(
    -- SERIAL erstellt automatisch eine fortlaufende Nummer (1, 2, 3...)
    -- PRIMARY KEY stellt sicher, dass jede ID absolut einzigartig ist
    id SERIAL PRIMARY KEY,

    -- NOT NULL bedeutet: Das Tier MUSS einen Namen haben (keine leeren Felder)
    -- VARCHAR(50) begrenzt die Länge auf 50 Zeichen (Sicherheitsgurt)
    pet_name VARCHAR(50) NOT NULL,
   

    -- Wir lassen breed (Rasse) optional, aber setzen ein Limit
    breed VARCHAR(50) DEFAULT 'Unknown',

    species VARCHAR(50) NOT NULL, 
    
    -- CHECK stellt sicher, dass keine unlogischen Daten (z.B. -5 Jahre) 
    -- in die Datenbank gelangen (Datenintegrität)

    age INTEGER CHECK (age >= 0 AND age < 20),

    -- DEFAULT false setzt den Wert automatisch auf "nicht verifiziert",
    -- wenn beim Erstellen nichts anderes angegeben wird
    verified BOOLEAN DEFAULT false,

    -- Ein Zeitstempel hilft uns zu wissen, wann das Tier registriert wurde
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ## 2.1 Datensätze für Haustiere
INSERT INTO pet (pet_name, breed, species, age, verified) VALUES
('Shamte', 'Europäisch Kurzhaar', 'cat',2, true),
('Twix', 'Mischling', 'cat', 6,false),
('Gina', 'Deutscher Schäferhund', 'dog', 2, true),
('Bello', 'Deutscher Schäferhund', 'dog',12, true),
('Dest', 'Wellensittich', 'bird', 5,false), 
('Maya', 'Nymphensittich', 'bird', 2, true); 


-- ## 3. Tierarztpraxis erstellen
-- ## 3.1 Datensätze einfügen


