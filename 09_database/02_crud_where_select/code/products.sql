/*CREATE TABLE IF NOT EXISTS test_produkte (
    -- Primärschlüssel: SERIAL sorgt für automatische Inkrementierung (1, 2, 3...)
    id SERIAL PRIMARY KEY,

    -- NOT NULL verhindert leere Namen; CHECK stellt sicher, dass kein leerer String kommt
    name TEXT NOT NULL CHECK (char_length(name) > 0),

    -- NUMERIC ist perfekt für Geld; CHECK verhindert negative Preise (sehr wichtig!)
    preis NUMERIC(10, 2) NOT NULL CHECK (preis >= 0),

    -- DEFAULT setzt den Wert auf 'false', wenn nichts angegeben wird
    verified BOOLEAN DEFAULT FALSE,

    -- TIMESTAMP mit Zeitzone ist Best Practice für Node.js Anwendungen (Stichwort: ISO-Strings)
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
*/
-- INSERT INTO test_produkte (name, preis) VALUES ('Caffee', -1.50);  -- Fehler: Preis ist  negativ
INSERT INTO test_produkte (name, preis) VALUES ('Espresso', 2.20);
INSERT INTO test_produkte (name, preis) VALUES ('Caffee', 1.50);

-- Mehrere Produkte auf einmal hinzufügen
INSERT INTO test_produkte (name, preis, verified) VALUES ('Kräuter Tee', 1.50, true), ('Kakao', 2.10, true), ('Schwarzer Tee', 1.20, false);
-- INSERT INTO test_produkte (name, preis) VALUES ('', 2.00); -- Fehler Name ist leer.
