# SQL Module: 4. 📖 Datenmodellierung & SQL Joins

## 🎯 Lernziele

- **Primär- & Fremdschlüssel:** Eindeutige Identifikation von Datensätzen.
- **Beziehungstypen:** Verstehen von `1:n` (One-to-Many), `1:1` (One-to-One) Relationen.
- **SQL Joins:** Daten aus verschiedenen Tabellen elegant kombinieren.

---

## ![treatment](./assets/treatment.png)

## 1. Die Logik: Beziehungsarten verstehen

Bevor wir Code schreiben, müssen wir die Realität in Logik übersetzen.

### 1.1 `One_to_One`:`1:1`-Beziehung

Nehmen wir das Beispiel **Besitzer** und **Hunde**:

- **pet → owner:(One_to_One)** Im Standardmodell gehört ein Tier genau einem Besitzer. ➔ **`1:1` Rückbeziehung**, dies bedeutet, dass zwischen den Datensätzen in beiden Tabellen **eine eindeutige Beziehung** besteht.

**Beispiele:**

- **user → userProfil**, Ein Benutzer kann nur ein Profil haben.

### 1.2 `One_to_Many`:`1:m`-Beziehung

- **owner → pet:(One_to_Many)** Ein Besitzer kann viele Haustiere haben. ➔ **`1:n` Beziehung**, dies bedeutet, dass zwischen den Datensätzen in beiden Tabellen keine eindeutige Beziehung besteht.

**Beispiele:**

- **customer → order**, Ein Kunde kann mehrere Bestellungen haben.

### 1.3 `Many_to_Many`:`n:m` -Beziehung

"... eine Beziehung zwischen zwei Tabellen, bei der jeder Datensatz in der einen Tabelle mit mehreren Datensätzen in der anderen Tabelle verknüpft sein kann und umgekehrt. Dies bedeutet, dass zwischen den Datensätzen beider Tabellen eine n:m-Beziehung besteht[1]."
**Beispiel:**
Ein Benutzer kann in vielen **Teams** sein, und ein Team hat viele **Benutzer**.
**Die 3 benötigten Tabellen:**

- 1 `app_user`: Speichert die Person,
- 1 `team`: Speichert die Teams (Marketing, Entwicklung, Design),
- 1 `user_team`: Die zwichentabelle, die `user_id und. team_id`verbindet,

- **team → user** **team → user**, Ein Kunde kann mehrere Bestellungen haben

> [!TIP]
> **Merksatz:** Der "Fremdschlüssel" steht immer auf der "`n-Seite`" (bei den vielen). Der Hund sagt: "Das hier ist die ID meines Herrchens!"

---

## 2. Datenbank-Schema (PostgreSQL) am Beispiel Tierarzpraxis 🐘

Wir erstellen unsere Tabellen. Achte auf den Datentyp `SERIAL` (automatische ID-Vergabe) und `REFERENCES` (die Verknüpfung).

**Beachte**, dass wir die Tabellen in einer bestimmten Reihenfolge erstellen müssen (zuerst owner, dann pet), damit die Verknüpfungen (**Foreign Keys**) funktionieren.

- Das `FOREIGN KEY` ist ein Feld in einer Tabelle, das sich auf das Feld `PRIMARY KEY` in einer anderen Tabellen bezieht.

### 2.1 Die Basis: Besitzer & Tiere

```sql
-- 1. Tabelle für Besitzer (owner)
CREATE TABLE owner (
    owner_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,                    -- VARCHAR ist oft performanter als TEXT für Namen
    email VARCHAR(255) UNIQUE NOT NULL,            -- E-Mail sollte meistens Pflicht (NOT NULL) sein
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Hilfreich: Wann wurde der User angelegt?
);

-- 2. Tabelle für Haustiere (pet)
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

    -- Ein Zeitstempel hilft uns zu wissen, wann das Tier registriert wurde
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
--
```

### 2.2 Erweiterung: Die Tierarztpraxis 🏥

Ein Tier kann viele Behandlungen erhalten. Wir fügen eine `Treatment`-Tabelle hinzu, um die Historie zu speichern.

```sql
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
```

**ON DELETE CASCADE:** (Optionaler Profi-Tipp im Code oben) Das sorgt dafür, dass wenn ein Besitzer gelöscht wird, auch automatisch alle seine Tiere gelöscht werden. Das hält die Datenbank sauber.

---

### 2.3 Datensätze einfügen (DML)

Hier füge die Testdaten ein, die genau deine Anforderungen erfüllen (Besitzer, Tiere, und Behandlungen).

[Daten zum Test](./code/treatment.sql)

```sql

```

## 3. Daten abfragen mit `JOIN` 🔗

Die **JOIN-Klausel** wird verwendet, um Zeilen aus zwei oder mehr Tabellen basierend auf einer gemeinsamen Spalte zu kombinieren.

---

### 3.1 Wann benutzt man welchen JOIN?

| Situation                              | Passender JOIN |
| -------------------------------------- | -------------- |
| Nur gültige Kombinationen anzeigen     | INNER JOIN     |
| Alle Tiere sehen, auch ohne Behandlung | LEFT JOIN      |
| Alle Behandlungen anzeigen             | RIGHT JOIN     |
| Vollständige Übersicht                 | FULL JOIN      |

---

[Hier ist die finale, optimierte Fassung](./docs/join_queries.md)

### 3.2 Spickzettel: Welchen JOIN wähle ich?

| Dein Ziel                                                    | Passender JOIN |
| ------------------------------------------------------------ | -------------- |
| **Präzision:** Nur Tiere mit Behandlungen sehen.             | `INNER JOIN`   |
| **Vollständigkeit:** Alle Tiere sehen (auch die gesunden).   | `LEFT JOIN`    |
| **Fehlersuche:** Behandlungen ohne zugeordnetes Tier finden. | `RIGHT JOIN`   |
| **Maximalansicht:** Alles anzeigen, was existiert.           | `FULL JOIN`    |

---

## 4. Anwendung

**Wie funktioniert das?**

Stell dir vor, du klebst die Zeilen der Tabellen dort aneinander, wo die IDs übereinstimmen: Der Fremdschlüssel der einen Tabelle muss auf den Primärschlüssel der anderen Tabelle zeigen (z. B. `pet.owner_id` = `owner.owner_id`).

### 4.1 Praxis-Abfrage: Wer wurde wie behandelt?

Wir möchten eine Liste mit dem **Namen des Besitzers**, **dem Namen des Tieres** und der **erbrachten Leistung**. Um diese Daten zusammenzuführen, geht die Datenbank Schritt für Schritt vor und nutzt die "ID-Anker" (Foreign Keys), die wir im Schema definiert haben.

**Test-Abfrage**

```sql
-- Globale Abfrage ohne Aliase
SELECT *
FROM owner
JOIN pet  ON pet.owner_id = owner.owner_id
JOIN treatment ON treatment.pet_id = pet.pet_id;

-- Globale Abfrage
SELECT *
FROM owner o
JOIN pet p ON p.owner_id = o.owner_id
JOIN treatment t ON t.pet_id = p.pet_id;

--
SELECT
    o.name AS owner_name,
    p.name AS pet_name,
    t.description AS treatment
FROM owner o
JOIN pet p ON p.owner_id = o.owner_id
JOIN treatment t ON t.pet_id = p.pet_id;

```

> [!IMPORTANT]
> **Tipp:** Wir nutzen hier **Aliase** (`o`, `p`, `t`). Das spart Schreibarbeit und macht die Abfrage übersichtlicher, besonders wenn mehrere Tabellen die gleichen Spaltennamen (wie `name`) verwenden!

### 4.2 Funktionsweise der Kettenreaktion

Diese SQL-Abfrage funktioniert wie eine logische Kette:

1. **Basis:** Wir starten bei den Besitzern (`owner o`).
2. **1. Glied:** Über `JOIN pet p` finden wir alle Tiere, die einem Besitzer zugeordnet sind.
3. **2. Glied:** Über `JOIN treatment t` knüpfen wir an jedes Tier die dazugehörigen medizinischen Behandlungen an.

Ohne diese Verknüpfungen hättest du nur isolierte Dateninseln – erst durch die Joins entsteht ein vollständiges Bild deiner Praxis-Daten.

---

### 4.3 Der Ausgangspunkt: `FROM owner o`

Die Datenbank schaut zuerst in die Tabelle `owner`. Alleine stehend weiß diese Tabelle nichts über Tiere oder Behandlungen. Sie sieht so aus:

| owner_id (PK) | name           |
| ------------- | -------------- |
| **1**         | Max Mustermann |

---

### 4.4 Die erste Brücke: `JOIN pet p ON p.owner_id = o.owner_id`

Jetzt sagt der Befehl: "Suche in der Tabelle `pet` nach allen Zeilen, bei denen die `owner_id` (Fremdschlüssel) genau der `owner_id` (Primärschlüssel) aus der `owner`-Tabelle entspricht."

- **Logik:** Die Datenbank findet den Hund "Bello". Bello hat in der Spalte `owner_id` die **1** stehen.
- **Match:** Da Max Mustermann die `owner_id: 1` hat, werden diese beiden Zeilen "zusammengeklebt".

---

### 4.5 Die zweite Brücke: `JOIN treatment t ON t.pet_id = p.pet_id`

Nun wird die Kette verlängert. Wir haben bereits die Verbindung **Besitzer ↔ Tier**. Jetzt schauen wir in die Tabelle `treatment`.

- **Logik:** Die Datenbank sucht nach Behandlungen, bei denen die `pet_id` (Fremdschlüssel) mit der `pet_id` (Primärschlüssel) des Tieres übereinstimmt.
- **Match:** Wenn Bello die `pet_id: 101` hat, sucht der Join alle Behandlungen (z. B. "Impfung"), die ebenfalls die `pet_id: 101` eingetragen haben.

---

### 4.6 Das Endergebnis: `SELECT ...`

Erst ganz am Ende filtert SQL aus diesem breiten "Datenteppich" nur die Spalten heraus, die du im `SELECT`-Teil angefordert hast:

| besitzer       | tier  | behandlung          |
| -------------- | ----- | ------------------- |
| Max Mustermann | Bello | Routine Vaccination |

---

## 5. 💡 Warum machen wir das so kompliziert? (Normalisierung)

Man könnte sich fragen: _"Warum schreiben wir den Namen des Besitzers nicht direkt in die Behandlungstabelle?"_

- **Daten-Konsistenz:** Wenn Max Mustermann umzieht oder seinen Namen ändert, müssten wir das bei **jeder** Behandlung ändern.
- **Speicherplatz:** Wir speichern den Namen nur **einmal** in der `owner`-Tabelle. Alle anderen Tabellen zeigen nur mit einer kleinen Zahl (der ID) darauf.

> **Zusammenfassend:** Ein `JOIN` ist wie ein Detektiv, der Hinweisen (Fremdschlüsseln) folgt, um verstreute Informationen wieder zu einem Gesamtbild zusammenzufügen. 🕵️‍♂️

---

### Referenz

1. [SQL Relationships with PostgreSQL](https://medium.com/@tkachuk.m_ak17/sql-relationships-with-postgresql-26c9a75c29c9)

- [Data Models](https://datamodels.databases.biz/)
- [Relationships in SQL – Complete Guide With Examples](https://www.devart.com/dbforge/sql/studio/sql-relationships.html)
- [NORMALFORMEN bei Datenbanken einfach erklärt (1. bis 3. Normalform)- video ](https://www.youtube.com/watch?v=caMVrHP-SIs)
- [Beziehungen in relationalen Datenbanken (1:n, n:m, 1:1). Einfach erklärt.](https://www.youtube.com/watch?v=W4UkIK2BwS8)

---

### Aufgabe

[260302-database-relationship_todo](https://classroom.github.com/a/xabm7jwb)
