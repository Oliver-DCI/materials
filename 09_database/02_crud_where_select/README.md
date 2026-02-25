# 🎓 SQL Modul: Daten beherrschen (CRUD & Automatisierung)

**Recap**
Eine relationale Datenbank ist eine Datenbank, die Informationen in einer oder mehreren Tabellen darstellt.

**Lernziele für heute:**

- **CRUD**- Klauseln veerwenden
- Daten gezielt filtern mit `WHERE`.
- Bestehende Datensätze sicher aktualisieren (`UPDATE`).
- Daten präzise löschen (`DELETE`).
- SQL-Skripte aus Dateien ausführen (`Batch-Processing`).
- ***

## 0. Recap: Was bisher geschah

Gestern haben wir die Basis gelegt:

1. **Erstellung** einer Datenbank
2. **CRUD**-Datenbank Ebene:
   - `CREATE DATABASE test;`
   - `\l`
   - `ALTER DATABASE test RENAME TO "test_new";`
   - `DROP DATABASE test;`
3. **Erstellung** einer Struktur(Tabelle) mit `CREATE TABLE db (id, name, etc);`.
4. **Daten hinzufügen** `INSERT TO table(....) VALUES(....);`
5. **Tabellen lesen** `SELECT * FROM db;`

## 1. 📊 SQL Datentypen: Die wichtigsten Grundlagen

Beim Erstellen einer Tabelle musst du für jede Spalte festlegen, welche Art von Daten dort "wohnen" dürfen.

| Datentyp      | Beschreibung                         | Beispiel-Inhalt           | Wann nutzen?                           |
| ------------- | ------------------------------------ | ------------------------- | -------------------------------------- |
| **`TEXT`**    | Beliebig lange Zeichenketten.        | `'Informatik'`, `'Lukas'` | Namen, Beschreibungen, Fächer.         |
| **`INTEGER`** | Ganze Zahlen (positiv & negativ).    | `1`, `42`, `-5`           | Semester, Alter, Stückzahlen.          |
| **`NUMERIC`** | Präzise Dezimalzahlen (Kommazahlen). | `1.5`, `99.99`            | Preise, Notendurchschnitt.             |
| **`BOOLEAN`** | Wahrheitswerte (Ja/Nein).            | `TRUE`, `FALSE`           | 'Eingeschrieben?', 'Bezahlt?'.         |
| **`DATE`**    | Kalenderdatum.                       | `'2024-10-01'`            | Geburtsdatum, Startdatum.              |
| **`SERIAL`**  | Automatisch hochzählende Ganzzahl.   | `1`, `2`, `3...`          | Fast immer für die `id` (Primary Key). |

## 3. Die CRUD-Abfragen

In der Informatik nutzen wir das Akronym **CRUD** für die vier Grundoperationen einer Datenbank:

| Buchstabe  | Bedeutung      | SQL-Befehl    |
| ---------- | -------------- | ------------- |
| **C**reate | Erstellen      | `INSERT INTO` |
| **R**ead   | Lesen/Abfragen | `SELECT`      |
| **U**pdate | Aktualisieren  | `UPDATE`      |
| **D**elete | Löschen        | `DELETE`      |

---

### 3.1 CREATE

```sql
-- Tabelle erstellen, falls sie noch nicht existiert
CREATE TABLE IF NOT EXISTS test_produkte (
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


```

#### Datensatz einfügen

```sql

INSERT INTO test_produkte (name, preis) VALUES ('Caffee', -1.50);  -- Fehler: Preis ist  negativ
INSERT INTO test_produkte (name, preis) VALUES ('', 2.00); -- Fehler Name ist leer.
INSERT INTO test_produkte (name, preis,verified) VALUES ('Espresso', 2.20);
INSERT INTO test_produkte (name, preis,verified) VALUES ('Caffee', 1.50);
INSERT INTO test_produkte (name, preis,verified) VALUES ('Kräuter Tee', 1.50), ('Kakao', 2.10)('Schwarzer Tee', 1.20);

```

### 3.2 READ

```sql
SELECT * FROM test_product -- to much für den Server, falls 1000 angezeigt werden soll
SELECT name FROM test_product -- Zeigt mir die Spalte namne
SELECT price FROM test_product -- Zeigt mir die Spalte price

```

### 3.2.1 Daten abfragen & filtern (`SELECT` + `WHERE`) und (`AND`, `OR`)

Um nicht immer alle Daten zu sehen, nutzen wir Filter.

- **Wichtig:** Textwerte müssen in **einfache Anführungszeichen** (`'Tee'`).

```sql
-- 3.2.1 Filtern nach Text
SELECT * FROM test_product WHERE name = 'Tee';

-- 3.2.2 Filtern nach Zahlen & Logik
SELECT * FROM test_product WHERE price >= 1.20 AND  Boolena;

-- 3.2.3 Filtern nach Zahlen & Logik
SELECT price FROM test_product WHERE price >= 1.50 AND  price <= 1.50 ;

```

---

### 3.3 ⚠️ Die goldene Regel des UPDATE

Was passiert, wenn ein Student das Fach wechselt oder ein Semester weiterkommt? Wir nutzen `UPDATE`.

**Niemals ein UPDATE ohne WHERE ausführen ⚠️!**

Vergisst du das `WHERE`, wird Postgres **jeden einzelnen** Studenten in der Tabelle auf 'Data Science' setzen. Es gibt in der Konsole kein "Undo" (Rückgängig).

> Sei vorsichtig mit `UPDATE` Abfragen
> Wenn du kein `WHERE` benutzt, werden alle Zeilen aktualisiert!

#### Preis eines Produkts ändern

```sql
UPDATE test_produkte
SET preis = 2.50
WHERE name = 'Espresso';
```

Ändert den Preis von **Espresso**.

---

#### Nach ID aktualisieren (empfohlen)

```sql
UPDATE test_produkte
SET preis = 1.80
WHERE id = 2;
```

Das ist die sicherste Methode.

---

#### Boolean-Wert ändern

```sql
UPDATE test_produkte
SET verified = true
WHERE id = 4;
```

---

#### Mehrere Spalten ändern

```sql
UPDATE test_produkte
SET name = 'Cappuccino',
    preis = 2.90
WHERE id = 1;
```

---

#### Mehrere Zeilen gleichzeitig ändern

Alle Produkte unter 2 Euro werden verifiziert:

```sql
UPDATE test_produkte
SET verified = true
WHERE preis < 2.00;
```

### 3.4. Daten löschen ( `DELETE`)

⚠️ **ACHTUNG:** Dieser Befehl ist gefährlich. Ohne eine `WHERE`-Klausel werden **alle** Zeilen der Tabelle verändert oder gelöscht!

❗ Ohne `WHERE` löscht dieser Befehl **alle Zeilen** der Tabelle.

- Die Tabellenstruktur bleibt bestehen.
- Alle Daten sind unwiderruflich gelöscht.
- Die `id`-Sequenz wird nicht automatisch zurückgesetzt.

#### Löschen nach ID(empfohlen)

Die sicherste Methode.
Die folgende Anweisung löscht genau ein Produkt.

```sql
DELETE FROM test_produkte
WHERE id = 3;

```

Die folgende Anweisung löscht alle Datensätze in der person Tabelle ohne twitter:

Max verlässt die Uni:

#### Löschen nach Name

```sql
DELETE FROM test_produkte
WHERE name = 'Espresso';

```

#### Löschen mit Bedingungen ( empfohlen)

Alle Produkte unter 2 Euro:

```sql
DELETE FROM test_produkte
WHERE preis < 2.00;

```

#### Vor dem Löschen prüfen

Gute Praxis

```sql
SELECT * FROM test_produkte
WHERE preis < 2.00;

```

#### ⚠️ Vorsicht vor dem Totalverlust

Auch hier gilt: Ohne `WHERE` löscht `DELETE FROM test_product;` **alle** Zeilen der Tabelle. Die Tabellenstruktur bleibt zwar bestehen, aber die Daten sind weg.

## Merksatz

- `DELETE` entfernt Daten.
- `WHERE` schützt dich vor Datenverlust.
- Löschen nach `id` ist am sichersten.

---

## 5. SQL aus einer Datei ausführen

Bisher haben wir alles live getippt. Profis schreiben SQL-Befehle in Dateien (`.sql`), um sie zu speichern und zu automatisieren.

### 5.1 Erstellung der Datei

1. Öffne einen Texteditor (VS Code).
2. Schreibe deine Befehle hinein und speichere sie als **`product.sql`** (z. B. auf dem Schreibtisch).

### 5.2 Die Datei in `psql` einlesen

Es gibt zwei Wege, dein Skript auszuführen:

**Weg A (Direkt vom Terminal aus):**

```bash
psql -d postgres -f ~/Desktop/studium.sql

```

**Weg B (Wenn du bereits in psql eingeloggt bist):**

```sql
\i ~/Desktop/studium.sql

```

**Oder**

```sql
test#:`\i` code_example.sql
```

---

### 6. CRUD

Man kann auf die Datenbank, Tabellen, sowie Spalten und Zeilen das CRUD anwenden.

[Explizite Beschreibung ](./docs/crud.md)

### Eselbrücke - SQL

[zum Text](./docs/eselbruecke.md)

### Aufgabe

[260224-database_crud](https://classroom.github.com/a/T7jjua1v)
