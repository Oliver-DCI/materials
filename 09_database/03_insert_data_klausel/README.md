# 🚀 SQL Modul – Tag 3 - 🛡️ Datenintegrität & Sicherheit

**Lernziele**

- Datenintegrität, Eindeutigkeit und sicherheilt von Daten
- Mock erstellen, Daten erstellen in JS/TS am Beispiel pet
- Mit Datem ungehen
- Arbeiten mit:
  - `WHERE`,- `GROUP BY`, - `COUNT()`
  - `ORDER BY`, `LIMIT` und `AS`

## 0. Recap: Was bisher geschah

- Daten gezielt filtern mit `WHERE`.
- Bestehende Datensätze sicher aktualisieren (`UPDATE`).
- Daten präzise löschen (`DELETE`).
- SQL-Skripte aus Dateien ausführen (`Batch-Processing`).

## 1. Daten validieren

Bevor wir Daten abfragen, müssen wir sicherstellen, dass sie "sauber" sind.

- **Eindeutigkeit (Uniqueness):** Ein `Primary Key` sorgt dafür, dass kein Datensatz doppelt existiert.
- **Datenintegrität:** Regeln (Constraints) wie `NOT NULL` oder `CHECK (age > 0)` verhindern "Müll" in der Datenbank.
- **Sicherheit:** Validierung schützt vor SQL-Injection und logischen Fehlern.

> [!NOTE]
> **Link-Tipp:** [Was ist Datenintegrität? (MDN Web Docs)](https://developer.mozilla.org/en-US/docs/Glossary/Database)

---

## 🧪 2. Mock-Data erstellen (JavaScript/Typescript)

### 2.1 Was ist Mock-Data?

Mock-Data (dt. „Attrappen-Daten“) sind künstlich erzeugte Datensätze, die die Struktur echter Nutzerdaten kopieren, aber keine echten Informationen enthalten.

### 2.2 Warum macht man das?

In der Entwicklung mit Node.js und Postgres steht man oft vor einem leeren Server. Damit man die API (z. B. GET-Endpoints) testen kann, ohne manuell 100 Zeilen tippen zu müssen, nutzt man Skripte.

### 2.3 Die Vorteile:

- **Unabhängigkeit:** Man kann das Backend testen, auch wenn das Frontend oder echte Nutzerdaten noch nicht existieren.
- **Geschwindigkeit:** Mit Bibliotheken wie `faker.js` lassen sich in Millisekunden tausende Testdaten generieren.
- **Fehlersuche:** Man kann gezielt „Edge Cases“ (Grenzfälle) einbauen, um zu sehen, wie die App reagiert.

## 🔍 3. SQL-Abfragen:

### 3.1 Was machen diese "Klauseln" eigentlich?

Stell dir vor, du hast einen riesigen unsortierten Stapel mit Patientenakten deiner Tierarztpraxis auf dem Tisch liegen. In der Datenbank sind das tausende Zeilen. Die SQL-Klauseln sind deine **Assistenten**, die diesen Stapel für dich bearbeiten:

- **`WHERE` (Der Türsteher):** Er lässt nur die Akten durch, die eine bestimmte Bedingung erfüllen (z. B. "Nur Hunde").
- **`GROUP BY` (Der Sortierer):** Er bildet Stapel. Alle Katzen auf einen Stapel, alle Hunde auf einen anderen.
- **`COUNT()` (Der Zähler):** Er zählt, wie viele Akten auf einem Stapel liegen.
- **`ORDER BY` (Der Perfektionist):** Er sortiert den Stapel neu, z. B. vom jüngsten zum ältesten Tier.
- **`LIMIT` (Der Zeitsparer):** Er sagt: "Stopp! Gib mir nur die obersten 5 Akten, das reicht mir erst mal."
- **`AS` (Der Etikettierer):** Er schreibt ein neues, lesbares Schild auf eine Akte oder Spalte (z. B. statt `p_name` einfach `Tier_Name`).

---

Wir übertragen unsere Pets in eine SQL-Tabelle und werten sie aus.

### 3.2 Die Tabelle am Beispiel `pet`

```sql
CREATE TABLE pet (
    -- SERIAL erstellt automatisch eine fortlaufende Nummer (1, 2, 3...)
    -- PRIMARY KEY stellt sicher, dass jede ID absolut einzigartig ist
    id SERIAL PRIMARY KEY,

    -- NOT NULL bedeutet: Das Tier MUSS einen Namen haben (keine leeren Felder)
    -- VARCHAR(50) begrenzt die Länge auf 50 Zeichen (Sicherheitsgurt)
    name VARCHAR(50) NOT NULL,

    -- Wir lassen breed (Rasse) optional, aber setzen ein Limit
    breed VARCHAR(50) DEFAULT 'Unknown',

    -- CHECK stellt sicher, dass keine unlogischen Daten (z.B. -5 Jahre)
    -- in die Datenbank gelangen (Datenintegrität)
    age INTEGER CHECK (age >= 0 AND age < 20),

    -- DEFAULT false setzt den Wert automatisch auf "nicht verifiziert",
    -- wenn beim Erstellen nichts anderes angegeben wird
    verified BOOLEAN DEFAULT false,

    -- Ein Zeitstempel hilft uns zu wissen, wann das Tier registriert wurde
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3.2 Die Abfragen

Hier lernst du, wie du Daten filterst, gruppierst und sortierst:

```sql
-- 1. Filtern mit WHERE
-- Zeige nur verifizierte Tiere, die älter als 3 sind
SELECT * FROM pet
WHERE verified = true AND age > 3;

-- 2. Aggregieren mit COUNT & GROUP BY
-- Wie viele Tiere haben wir pro Rasse?
SELECT breed, COUNT(*) AS total_count
FROM pet
GROUP BY breed;
-- AS erstellt einen Alias (Spaltenname im Ergebnis wird umbenannt)

-- 3. Sortieren (ORDER BY) und Limitieren (LIMIT)
-- Zeige die 2 ältesten Tiere
SELECT name, age
FROM pet
ORDER BY age DESC   -- DESC = Absteigend (größte zuerst)
LIMIT 2;            -- Nur die ersten 2 Ergebnisse zeigen

```

---

## 4. Die Übersicht

| SQL-Befehl     | Die "Übersetzung"   | Was passiert im Hintergrund?                                                | Beispiel            |
| -------------- | ------------------- | --------------------------------------------------------------------------- | ------------------- |
| **`WHERE`**    | "Nur wenn..."       | **Filtert** die Rohdaten, bevor sie verarbeitet werden.                     | `WHERE age < 10`    |
| **`GROUP BY`** | "Gruppiere nach..." | Fasst Zeilen mit gleichem Inhalt (z. B. Rasse) zu einem **Block** zusammen. | `GROUP BY breed`    |
| **`COUNT()`**  | "Zähle mal..."      | Eine Funktion, die die **Anzahl** der Einträge berechnet.                   | `COUNT(*)`          |
| **`ORDER BY`** | "Sortiere nach..."  | Ändert die **Reihenfolge** der Anzeige (A-Z oder 1-100).                    | `ORDER BY name ASC` |
| **`LIMIT`**    | "Nur die ersten..." | Schneidet das Ergebnis ab, um die **Menge** zu begrenzen.                   | `LIMIT 5`           |
| **`AS`**       | "Nenne es..."       | Erstellt einen **Spitznamen** (Alias) für eine Spalte.                      | `name AS pet_name`  |

### Ein kleiner Merksatz für die Tafel:

> "Mit WHERE wähle ich aus, mit GROUP BY fasse ich zusammen und mit ORDER BY bringe ich Struktur rein."

### Aufgabe

[26025-database-queries](https://classroom.github.com/a/0pG0SMwd)
