# SQL Module: 4. 📖 Datenmodellierung & SQL Joins

## 🎯 Lernziele

- **Primär- & Fremdschlüssel:** Eindeutige Identifikation von Datensätzen.
- **Beziehungstypen:** Verstehen von `1:n` (One-to-Many), `1:1` (One-to-One) Relationen.
- **SQL Joins:** Daten aus verschiedenen Tabellen elegant kombinieren.

---

## 1. Die Logik: Beziehungsarten verstehen

Bevor wir Code schreiben, müssen wir die Realität in Logik übersetzen.

### 1.1 `One_to_One`:`1:1`-Beziehung

Nehmen wir das Beispiel **Besitzer** und **Hunde**:

- **pet → owner:(One_to_One)** Im Standardmodell gehört ein Tier genau einem Besitzer. ➔ **`1:1` Rückbeziehung**, dies bedeutet, dass zwischen den Datensätzen in beiden Tabellen **eine eindeutige Beziehung** besteht.

**Beispiele:**

- **user → userProfil**, Ein Benutzer kann nur ein Profil haben

### 1.2 `One_to_Many`:`1:m`-Beziehung

- **owner → pet:(One_to_Many)** Ein Besitzer kann viele Haustiere haben. ➔ **`1:n` Beziehung**, dies bedeutet, dass zwischen den Datensätzen in beiden Tabellen keine eindeutige Beziehung besteht.

**Beispiele:**

- **customer → order**, Ein Kunde kann mehrere Bestellungen haben

### 1.3 `Many_to_Many`:`m:m` -Beziehung

"... eine Beziehung zwischen zwei Tabellen, bei der jeder Datensatz in der einen Tabelle mit mehreren Datensätzen in der anderen Tabelle verknüpft sein kann und umgekehrt. Dies bedeutet, dass zwischen den Datensätzen beider Tabellen eine n:m-Beziehung besteht[1]."
**Beispiele:**

- **team → user**, Ein Kunde kann mehrere Bestellungen haben

> [!TIP]
> **Merksatz:** Der "Fremdschlüssel" steht immer auf der "`n-Seite`" (bei den vielen). Der Hund sagt: "Das hier ist die ID meines Herrchens!"

---

## 2. Datenbank-Schema (PostgreSQL) am Beispiel Tierarzpraxis 🐘

Wir erstellen unsere Tabellen. Achte auf den Datentyp `SERIAL` (automatische ID-Vergabe) und `REFERENCES` (die Verknüpfung).
**Beachte**, dass wir die Tabellen in einer bestimmten Reihenfolge erstellen müssen (zuerst owner, dann pet), damit die Verknüpfungen (**Foreign Keys**) funktionieren.

### 2.1 Die Basis: Besitzer & Tiere

```sql
-- 1. Tabelle für Besitzer (owner)
CREATE TABLE owner (
    id SERIAL PRIMARY KEY,    -- Unser eindeutiger "Anker"
    name TEXT NOT NULL,       -- Name des Besitzers und er soll nicht Leer sein
    email TEXT UNIQUE         -- Optional: E-Mail darf nicht doppelt vorkommen
);

-- 2. Tabelle für Haustiere(pet)
CREATE TABLE pet (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    species TEXT,             -- z.B. Dog, Cat
    breed TEXT,
    owner_id INTEGER REFERENCES owner(id) ON DELETE CASCADE -- Der Foreign Key (FK) zum Besitzer
);

```

### 2.2 Erweiterung: Die Tierarztpraxis 🏥

Ein Tier kann viele Behandlungen erhalten. Wir fügen eine `Treatment`-Tabelle hinzu, um die Historie zu speichern.

```sql
-- 3. Tabelle für Behandlungen
CREATE TABLE treatment (
    id SERIAL PRIMARY KEY,
    description TEXT NOT NULL,
    cost DECIMAL(10, 2),      -- Für Preise nutzen wir Decimal/Numeric
    treatment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    pet_id INTEGER REFERENCES pet(id) ON DELETE CASCADE-- Verknüpfung zum behandelten Tier
);

```

**ON DELETE CASCADE:** (Optionaler Profi-Tipp im Code oben) Das sorgt dafür, dass wenn ein Besitzer gelöscht wird, auch automatisch alle seine Tiere gelöscht werden. Das hält die Datenbank sauber.

---

### 2.3 Datensätze einfügen (DML)

Hier füge die Testdaten ein, die genau deine Anforderungen erfüllen (2 Besitzer, 3 Tiere, 5 Behandlungen).
[Daten zum Test](./code/treatment.sql)

## 3. Daten abfragen mit `JOIN` 🔗

Tabellen sind getrennt gespeichert. Mit einem **JOIN** verbinden wir sie über gemeinsame Schlüssel (z. B. `besitzer_id`, `tier_id`). So können wir zusammengehörige Daten in **einer Abfrage** anzeigen.

Beispiel aus der Tierarztpraxis:
Wir möchten **Besitzer + Tiername + Behandlungskosten** gemeinsam sehen. Dafür verbinden wir die Tabellen logisch.

---

### 3.1 `INNER JOIN`

### 👉 Bedeutung:

Zeigt **nur Datensätze, die in beiden Tabellen eine passende Verbindung haben**.

### 📌 Einfach erklärt:

Nur die Schnittmenge beider Tabellen wird angezeigt.

**In unserem Beispiel:**

Nur Tiere, die auch wirklich eine Behandlung haben.

```
Besitzer     Tiere     Behandlungen
   ✔           ✔             ✔   → wird angezeigt
   ✔           ✔             ✖   → wird NICHT angezeigt
```

---

### 3.2 `LEFT JOIN` (LEFT OUTER JOIN)

### 👉 Bedeutung:

Zeigt **alle Datensätze aus der linken Tabelle** und die passenden aus der rechten.
Wenn es keine passenden gibt, werden `NULL`-Werte angezeigt.

### 📌 Einfach erklärt:

Alles von links – auch wenn rechts nichts existiert.

**In unserem Beispiel:**

Alle Tiere – auch wenn sie noch **keine Behandlung** hatten.

```
Linke Tabelle (Tiere) wird vollständig gezeigt.
Fehlende Behandlungen → NULL
```

---

### 3.4 `RIGHT JOIN` (RIGHT OUTER JOIN)

### 👉 Bedeutung:

Zeigt **alle Datensätze aus der rechten Tabelle** und passende aus der linken.

### 📌 Einfach erklärt:

Alles von rechts – auch wenn links nichts existiert.

**In unserem Beispiel:**

Alle Behandlungen werden angezeigt – auch wenn ein Tier-Datensatz fehlen würde.

```
Rechte Tabelle (Behandlungen) wird vollständig gezeigt.
Fehlende Tierdaten → NULL
```

---

### 3.4 `FULL JOIN` (FULL OUTER JOIN)

### 👉 Bedeutung:

Zeigt **alle Datensätze aus beiden Tabellen**.
Wenn keine passende Verbindung existiert, werden fehlende Werte als `NULL` angezeigt.

### 📌 Einfach erklärt:

Vereinigung beider Tabellen – alles wird angezeigt.

**In unserem Beispiel:**

- Tiere mit Behandlung
- Tiere ohne Behandlung
- (Theoretisch) Behandlungen ohne Tier

```
Alles aus beiden Tabellen.
Fehlende Partner → NULL
```

---

### Wann benutzt man welchen JOIN?

| Situation                              | Passender JOIN |
| -------------------------------------- | -------------- |
| Nur gültige Kombinationen anzeigen     | INNER JOIN     |
| Alle Tiere sehen, auch ohne Behandlung | LEFT JOIN      |
| Alle Behandlungen anzeigen             | RIGHT JOIN     |
| Vollständige Übersicht                 | FULL JOIN      |

---

## 4. Anwendung

**Wie funktioniert das?**

Stell dir vor, du klebst die Zeilen der Tabellen dort aneinander, wo die IDs übereinstimmen (`pet.owner_id` = `Owner.id`).

### 4.1 Praxis-Abfrage: Wer wurde wie behandelt?

Wir möchten eine Liste mit dem Namen des Besitzers, dem Namen des Tieres und der erbrachten Leistung:

- Diese SQL-Abfrage ist wie eine Kettenreaktion
- Um die Daten zusammenzuführen, geht die Datenbank Schritt für Schritt vor und nutzt die "ID-Anker", die wir im Schema definiert haben.

**Test-Abfrage**

```sql
SELECT
    o.name AS owner_name,
    p.name AS pet_name,
    t.description AS treatment
FROM Owner o
JOIN pet p ON p.owner_id = o.id
JOIN treatment t ON t.pet_id = p.id;

```

> [!IMPORTANT]
> **Pro-Tipp:** Wir nutzen hier **Aliase** (`o`, `p`, `t`). Das spart Schreibarbeit und macht die Abfrage übersichtlicher!

### 4.2 Beschreibung

Diese SQL-Abfrage ist wie eine **Kettenreaktion**. Um die Daten zusammenzuführen, geht die Datenbank Schritt für Schritt vor und nutzt die "ID-Anker", die wir im Schema definiert haben.

Hier ist die schrittweise Erklärung, wie diese Verbindung (der Join) zustande kommt:

---

### 4.3 Der Ausgangspunkt: `FROM owner o`

Die Datenbank schaut zuerst in die Tabelle `owner`. Alleine stehend weiß diese Tabelle nichts über Tiere oder Behandlungen. Sie sieht nur so aus:

| id (PK) | name           |
| ------- | -------------- |
| **1**   | Max Mustermann |

---

### 4.4 Die erste Brücke: `JOIN pet p ON p.owner_id = o.id`

Jetzt sagt der Befehl: "Suche in der Tabelle `pet` nach allen Zeilen, bei denen die `owner_id` genau der `id` aus der `owner`-Tabelle entspricht."

- **Logik:** Die Datenbank findet den Hund "Bello". Bello hat die `owner_id: 1`.
- **Match:** Da Max Mustermann die `id: 1` hat, werden diese beiden Zeilen nebeneinandergelegt.

---

### 4.5 Die zweite Brücke: `JOIN treatment t ON t.pet_id = p.id`

Nun wird die Kette verlängert. Wir haben bereits die Verbindung **Besitzer ↔ Tier**. Jetzt schauen wir in die Tabelle `treatment`.

- **Logik:** Die Datenbank sucht nach Behandlungen, bei denen die `pet_id` mit der `id` des Tieres übereinstimmt, das wir gerade im vorigen Schritt gefunden haben.
- **Match:** Wenn Bello die `id: 101` hat, sucht der Join alle Behandlungen (z. B. "Impfung"), die ebenfalls die `pet_id: 101` eingetragen haben.

---

### 4.6 Das Endergebnis: `SELECT ...`

Erst ganz am Ende filtert SQL aus diesem riesigen "Teppich" aus verbundenen Daten nur die Spalten heraus, die wir wirklich sehen wollen:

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

## 🛠️ Aufgaben für euch

1. **Schema-Check:** Erstellt die Tabellen in eurer Datenbank.
2. **Daten füttern:** Fügt mindestens 2 Besitzer, 3 Tiere und 5 Behandlungen ein (`INSERT INTO`).

---
