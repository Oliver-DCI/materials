# 📚 SQL: Datenbank-Sicherheit & Design

**Fokus:** Transaktionen, ACID-Prinzip und Daten-Normalisierung.

### Lernziele

- Verstehen was, SQL-Transaktionen sind.
  - Daten sollen genau und zuverlässig sein.
- Lernen das ACID-Prinzip (Atomarität, Konsistenz, Isolation, Dauerhaftigkeit)
- Daten-Normalisierung

## 1. Transaktionen: "Alles-oder-Nichts" oder Datenbanktransaktion

Eine Transaktion fasst mehrere SQL-Befehle(`INSERT, UPDATE, DELETE`) zu einer unteilbaren Einheit zusammen.

**Warum?** Stell dir eine Banküberweisung vor:

1. Geld bei Konto A abziehen.
2. Geld bei Konto B hinzufügen.

_Wenn Schritt 2 fehlschlägt, darf Schritt 1 nicht bestehen bleiben!_

**HauptBefehle:**

- `BEGIN;` – Startet eine neue Transaktion.
- `COMMIT;` – Speichert alle Änderungen endgültig(dauerhaft).
- `ROLLBACK;` – Macht alles rückgängig, falls ein Fehler passiert ist.

### 1.2 Zweck von SQL Transaktionen

"Bei Transaktionen werden entweder alle Änderungen innerhalb der Transaktion erfolgreich angewandt oder keine davon. Dies garantiert, dass die Datenbank konsistent und frei von Korruption bleibt"[2].
Transaktionen werden technish mit Hilfe des Transaktiosprotokolls ermöglicht.

**_Beispiel_ Banküberweisung:**

```sql
BEGIN TRANSACTION;
UPDATE Konte SET saldo = saldo - 500 WHERE id = 100;
UPDATE Konte SET saldo = saldo + 50 WHERE id = 123;
COMMIT; -- Oder ROLLBACK bei Fehler


```

Wenn ein Vorgang ausfällt, ohne dass eine Transaktion stattfindet, riskierst du inkonsistente Daten - Geld wird abgezogen, aber nicht gutgeschrieben.

### 1.2 Das ACID-Prinzip

ACID garantiert, dass eine Datenbank auch bei Fehlern oder Abstürzen zuverlässig bleibt.

| Buchstabe | Prinzip                          | Erklärung                                                                            |
| --------- | -------------------------------- | ------------------------------------------------------------------------------------ |
| **A**     | **Atomicity** (Atomarität)       | "Ganz oder gar nicht". Eine Transaktion kann nicht halb fertig sein.                 |
| **C**     | **Consistency** (Konsistenz)     | Die DB ist vorher und nachher in einem gültigen Zustand (Regeln werden eingehalten). |
| **I**     | **Isolation** (Isolation)        | Gleichzeitige Transaktionen stören sich nicht gegenseitig.                           |
| **D**     | **Durability** (Dauerhaftigkeit) | Einmal gespeichert, bleiben die Daten da (auch bei Stromausfall).                    |

---

**Zusammefassung** Transaktionen folgen dem ACID-Prinzip (Atomicity, Consistency, Isolation, Durability). Das bedeutet: Entweder alles klappt, oder gar nichts.

---

## 2. Daten-Normalisierung am Beispiel Tierarztpraxis 🏥

Normalisierung ist die Kunst, Redundanzen (doppelte Daten) zu vermeiden und Daten logisch so zu trennen, dass jede Information nur an **einem** Ort gespeichert wird.

### ❌ Das Problem: Die "Chaos-Tabelle" (Unnormalisiert)

## ![alt text](image.png)

In dieser Tabelle ist alles vermischt. Wenn ein Besitzer umzieht oder eine E-Mail ändert, müssten wir jeden einzelnen Eintrag für jedes seiner Tiere bearbeiten.

| pet_id | pet_name | spezies | owner_name | email           | treatment          | cost   |
| ------ | -------- | ------- | ---------- | --------------- | ------------------ | ------ |
| 4      | Bello    | dog     | David      | david@test.de   | Impfung            | 50.00  |
| 7      | Tobby    | cat     | Antonio    | antonio@test.de | Impfung            | 50.00  |
| 2      | Twix     | cat     | Stine      | stine@test.de   | EntWurmung         | 25.00  |
| 4      | Bello    | dog     | David      | david@test.de   | Zahnreinigung      | 120.00 |
| 3      | Gina     | dog     | Velina     | Velina@test.de  | Impfung            | 50.00  |
| 6      | Maya     | cat     | Sandra     | sandra@test.de  | EntWurmung         | 25.00  |
| 5      | Dest     | bird    | Antonio    | antonio@test.de | Schnabel Reinigung | 120.00 |
| 8      | Gaspar   | cat     | Sandra     | sandra@test.de  | Allg. Untersuchung | 55.00  |

---

### ✅ Die Lösung: Die 3 Normalformen 🧹

Normalisierung bedeutet, eine Datenbank so zu strukturieren, dass **Redundanzen** (doppelte Daten) vermieden werden. Ziel ist es, jede Information genau einmal zu speichern.

1. **1. Normalform (1NF): Atomarität** ⚛️

- Jedes Feld enthält nur **einen** Wert (z. B. nicht "Hund, Beagle" in einer Zelle, sondern getrennt).
  **Wrong Tabelle**

  | owner_id | pet_name    | spezies | owner_name | email           |
  | -------- | ----------- | ------- | ---------- | --------------- |
  | 4        | Bello       | dog     | David      | david@test.de   |
  | 5        | Dest, Tobby | cat     | Antonio    | antonio@test.de |

2. **2. Normalform (2NF): Vollständige Abhängigkeit** 🔗

- Wir trennen Daten, die unterschiedliche "Dinge" beschreiben. Besitzerdaten kommen in eine eigene Tabelle, da sie nicht direkt vom Haustier abhängen.

| owner_id | name    | email           |
| -------- | ------- | --------------- |
| 2        | Stine   | stine@test.de   |
| 3        | Velina  | velina@test.de  |
| 4        | David   | david@test.de   |
| 5        | Antonio | antonio@test.de |
| 6        | Sandra  | sandra@test.de  |

3. **3. Normalform (3NF): Keine transitiven Abhängigkeiten** 🧹

- Informationen, die nicht direkt zum Hauptschlüssel gehören (z. B. PLZ gehört zum Ort, nicht zum Tier), werden in eigene Tabellen ausgelagert.

---

### 🛠️ Die "saubere" Praxis-Struktur (ERM)

Hier siehst du, wie wir die Daten effizient aufteilen. Ein Besitzer kann **viele Tiere** haben, und ein Tier kann **viele Behandlungen** erhalten.

#### 1. Tabelle: `owner` (Der Besitzer)

| owner_id | name    | email           |
| -------- | ------- | --------------- |
| 1        | Oli     | oli@test.de     |
| 2        | Stine   | stine@test.de   |
| 3        | Velina  | velina@test.de  |
| 4        | David   | david@test.de   |
| 5        | Antonio | antonio@test.de |
| 6        | Sandra  | sandra@test.de  |

#### 2. Tabelle: `pet` (Das Tier)

| pet_id | name   | breed                 | species | age | verified | owner_id |
| ------ | ------ | --------------------- | ------- | --- | -------- | -------- |
| 1      | Shamte | Europäisch Kurzhaar   | cat     | 2   | t        | 1        |
| 2      | Twix   | Mischling             | cat     | 6   | f        | 2        |
| 3      | Gina   | Deutscher Schäferhund | dog     | 2   | t        | 3        |
| 4      | Bello  | Deutscher Schäferhund | dog     | 12  | t        | 4        |
| 5      | Dest   | Wellensittich         | bird    | 5   | f        | 5        |
| 6      | Maya   | Angora                | cat     | 5   | t        | 6        |
| 7      | Tobby  | Mishling              | cat     | 3   | t        | 5        |
| 8      | Gaspar | Mischling             | cat     | 4   | t        | 6        |

#### 3. Tabelle: `treatment` (Die Behandlung)

| treatment_id (PK) | description        | cost   | pet_id (FK) |
| ----------------- | ------------------ | ------ | ----------- |
| 1                 | Impfung            | 50.00  | 4           |
| 2                 | Impfung            | 50.00  | 7           |
| 3                 | Entwurmung         | 25.00  | 2           |
| 4                 | Zahnreinigung      | 120.00 | 4           |
| 5                 | Impfung            | 50.00  | 3           |
| 6                 | Entwurmung         | 15.00  | 6           |
| 7                 | Schnabel Reinigung | 120.00 | 5           |
| 8                 | All. Untersuchnug  | 55.00  | 8           |

---

[Mehr dazu hier](./docs/normalform.md)

---

### 💡 10 Beispiele für die Abfrage (Queries)

Hier siehst du, wie wir die normalisierten Daten wieder zusammenführen:

1. **Wer gehört zu wem?** Liste alle Tiernamen und ihre Besitzer.
2. **Multitier-Besitzer:** Zeige alle Besitzer, die mehr als ein Haustier haben.
3. **Umsatz-Check:** Berechne die Gesamtkosten aller Behandlungen für Hund "Bello".
4. **Spezies-Statistik:** Wie viele Katzen sind in der Praxis registriert?
5. **Senioren-Suche:** Finde alle Tiere, die älter als 10 Jahre sind.
6. **Kontaktliste:** Zeige die E-Mail-Adressen aller Besitzer von Vögeln (`species = 'Bird'`).
7. **Rechnungserstellung:** Verknüpfe `owner`, `pet` und `treatment`, um eine Gesamtrechnung pro Name zu erstellen.
8. **Teure Patienten:** Welches Tier hat Behandlungen verursacht, die insgesamt über 200€ kosten?
9. **Behandlungsverlauf:** Liste alle Beschreibungen (`description`) für ein bestimmtes Tier chronologisch auf.
10. **Ordnung halten:** Finde Besitzer (`owner`), die aktuell gar kein Tier in der Liste haben (z. B. über einen `LEFT JOIN`).

---

### 📌 Merkzettel für die Praxis

> [!IMPORTANT]
> **Warum dieser Aufwand?**
>
> - **Speicherplatz:** Wir speichern "Max Mustermann" nur einmal, egal wie viele Tiere er hat.
> - **Daten-Integrität:** Wenn sich Max' E-Mail ändert, korrigieren wir sie an **einer** Stelle in der `owner`-Tabelle.
> - **Geschwindigkeit:** Indizes auf den IDs (`pet_id`, `owner_id`) machen die Suche in Millionen Datensätzen blitzschnell.

---

**Zusammenfassung:**

- **Normalisierung** sorgt für eine saubere Struktur ohne Datenmüll.
  - Anomalien beiem Einfügen
  - Schwierigkeiten bei der Verwaltung von Beziehungen
  - partielle Abhängigkeiten und transitive Abhängigkeiten

- **IDs** sind die Ankerpunkte (Primär- und Fremdschlüssel).
- **Relationen** (1:n) erlauben es uns, komplexe Lebensbereiche wie eine Tierarztpraxis perfekt abzubilden.

---

### Referenz

1. [Transaktionen](https://postgresql.de/transaktionen)
2. [Verstehen von SQL-Transaktionen: Ein umfassender Leitfaden](https://www.datacamp.com/de/tutorial/sql-transactions)
3. [Was ist überhaupt eine Datenbanktransaktion? Einfach erklärt für Einsteiger - Video](https://www.youtube.com/watch?v=z3OF8BXCZ3E)

- [Normalisierung (Datenbank)](<https://de.wikipedia.org/wiki/Normalisierung_(Datenbank)>)
- [Was ist die Normalisierung (Normalformen)? - einfach erklärt!](https://www.youtube.com/watch?v=N0M0_xWjIIE)

### Aufgabe

- [260303-database-modell-normal](https://classroom.github.com/a/tyVo8m6s)
