/*
DROP TABLE treatment;
DROP TABLE pet;
DROP TABLE owner;
 */
-- ========================================
-- Tierarzpraxis
-- =======================================
-- ## 1. Tabelle für Besitzer (id, name, email) erstellen
-- ## 1.1 Datensatze hinzufügen
CREATE TABLE owner (
    owner_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUEpet
);
-- Daten einfügen in die DB
INSERT INTO owner (name, email) VALUES('Oli', 'oli@test.de'),('Stine', 'stine@test.de'),
('Velina', 'velina@test.de'), ('David', 'david@test.de'),('Antonio', 'antonio@test.de'),('Sandra', 'sandra@test.de'); 


--DROP TABLE pet;
-- ## 2. Tabelle für Haustiere (id, name, breed, especies, verified )
 CREATE TABLE pet(
    -- SERIAL erstellt automatisch eine fortlaufende Nummer (1, 2, 3...)
    -- PRIMARY KEY stellt sicher, dass jede ID absolut einzigartig ist
    pet_id SERIAL PRIMARY KEY,

    -- NOT NULL bedeutet: Das Tier MUSS einen Namen haben (keine leeren Felder)
    -- VARCHAR(50) begrenzt die Länge auf 50 Zeichen (Sicherheitsgurt)
    name VARCHAR(50) NOT NULL,
   

    -- Wir lassen breed (Rasse) optional, aber setzen ein Limit
    breed VARCHAR(50) DEFAULT 'Unknown',

    species VARCHAR(50) NOT NULL, 
    
    -- CHECK stellt sicher, dass keine unlogischen Daten (z.B. -5 Jahre) 
    -- in die Datenbank gelangen (Datenintegrität)

    age INTEGER CHECK (age >= 0 AND age < 20),

    -- DEFAULT false setzt den Wert automatisch auf "nicht verifiziert",
    -- wenn beim Erstellen nichts anderes angegeben wird
    verified BOOLEAN DEFAULT false, 

   -- Fremdshlüssel einfügen
   -- Also der Besitzer Id
   owner_id INTEGER REFERENCES owner(owner_id)  ON DELETE CASCADE,
    -- Ein Zeitstempel hilft uns zu wissen, wann das Tier registriert wurde
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- ## 2.1 Datensätze für Haustiere
INSERT INTO pet (name, breed, species, age, verified, owner_id) VALUES
('Shamte', 'Europäisch Kurzhaar', 'cat',2, true,1),
('Twix', 'Mischling', 'cat', 6,false, 2),
('Gina', 'Deutscher Schäferhund', 'dog', 2, true,3),
('Bello', 'Deutscher Schäferhund', 'dog',12, true, 4),
('Dest', 'Wellensittich', 'bird', 5,false,5), 
('Maya', 'Nymphensittich', 'cat', 5, true,6); 
 

-- ## 3. Tierarztpraxis erstellen
-- ## 3.1 Datensätze einfügen


-- Tabelle für Behandlungen (treatment)
 CREATE TABLE treatment (
    treatment_id SERIAL PRIMARY KEY,        -- Konsistente Benennung (treatment_id statt id)
    description VARCHAR(255) NOT NULL,      -- VARCHAR für schnellere Suche, NOT NULL ist gut
    cost DECIMAL(10, 2) NOT NULL CHECK (cost >= 0), -- Kosten dürfen nicht negativ sein!
    treatment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Automatischer Zeitstempel

    -- Fremdschlüssel-Verknüpfung
    -- WICHTIG: Die Referenz muss auf 'pet_id' zeigen, da wir die Spalte so benannt haben
    pet_id INTEGER NOT NULL REFERENCES pet(pet_id) ON DELETE CASCADE
); 
-- Jetzt möchten wir die Datensätze in die Behandlungstabelle hinzufügen.
INSERT INTO treatment (description, cost, pet_id) VALUES('info Tollwut',23.45, 1),('Allgemeien Untersuchung', 45,4), ('Zahnreinigung',34, 3),('EntWurmung',35 ,5); 

