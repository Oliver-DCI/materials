# 🎓 Erste Schritte in PostgreSQL

## 1. Verbindung herstellen

Im Terminal:

```bash
psql postgres
```

Wenn du das siehst, bist du verbunden:

```
postgres=#
```

---

## 2. Eine Tabelle erstellen

Wir erstellen eine Tabelle `studenten`.

```sql
CREATE TABLE studenten (
  id SERIAL PRIMARY KEY,
  name TEXT,
  alter INTEGER,
  fach TEXT
);
```

Ergebnis:

```
CREATE TABLE
```

---

## 3. SQL-Datentypen: Die Bausteine deiner Tabellen

Bevor wir Daten speichern, müssen wir festlegen, in welches "Fach" sie passen. Das spart Speicherplatz und verhindert Fehler.

| Datentyp         | Bedeutung        | Best Use Case (Warum?)                                                 | Beispiel im SQL         |
| ---------------- | ---------------- | ---------------------------------------------------------------------- | ----------------------- |
| **`SERIAL`**     | Automatische ID  | **Primärschlüssel:** Die Datenbank zählt von selbst hoch (1, 2, 3...). | `id SERIAL PRIMARY KEY` |
| **`INTEGER`**    | Ganze Zahl       | **Mengen & Alter:** Für alles, was keine Nachkommastellen hat.         | `age INTEGER`           |
| **`DECIMAL`**    | Genaue Kommazahl | **Geld:** Verhindert Rundungsfehler bei Preisen/Kosten.                | `price DECIMAL(10,2)`   |
| **`VARCHAR(n)`** | Kurzer Text      | **Begrenzung:** Für Namen oder Codes (max. _n_ Zeichen).               | `name VARCHAR(50)`      |
| **`TEXT`**       | Langer Text      | **Flexibilität:** Für Beschreibungen oder lange Berichte.              | `bio TEXT`              |
| **`BOOLEAN`**    | Wahr / Falsch    | **Status:** Ja/Nein-Fragen (z.B. Bezahlt? Verifiziert?).               | `is_verified BOOLEAN`   |
| **`DATE`**       | Datum            | **Kalender:** Nur das Datum ohne Uhrzeit.                              | `birthday DATE`         |
| **`TIMESTAMP`**  | Datum + Zeit     | **Protokoll:** Wann genau wurde etwas erstellt?                        | `created_at TIMESTAMP`  |

---

## 4. Tabellen anzeigen

Alle Tabellen anzeigen:

```sql
\dt
```

---

## 5. Daten einfügen (INSERT)

Jetzt fügen wir Daten ein.

```sql
INSERT INTO studenten (name, alter, fach)
VALUES ('Anna', 22, 'Informatik');
```

Noch ein Beispiel:

```sql
INSERT INTO studenten (name, alter, fach)
VALUES ('Max', 24, 'Mathematik');
```

Ergebnis:

```
INSERT 0 1
```

---

## 6. Daten anzeigen (SELECT)

## Alle Spalten

```sql
SELECT * FROM studenten;
```

---

### 6.1 Bestimmte Spalten

```sql
SELECT name FROM studenten;
```

Oder:

```sql
SELECT name, fach FROM studenten;
```

---

## 7. Übersicht wichtiger Befehle

| Aktion                     | Befehl                        |
| -------------------------- | ----------------------------- |
| Tabelle erstellen          | `CREATE TABLE ...`            |
| Tabellen anzeigen          | `\dt`                         |
| Daten einfügen             | `INSERT INTO ...`             |
| Alle Daten anzeigen        | `SELECT * FROM studenten;`    |
| Bestimmte Spalten anzeigen | `SELECT name FROM studenten;` |
| psql beenden               | `\q`                          |

---

## Wichtiges Konzept

- `CREATE TABLE` → erstellt die Struktur
- `INSERT` → fügt Daten ein
- `SELECT` → liest Daten
- `SERIAL PRIMARY KEY` → eindeutige ID

## 8. Kommentar in SQL-Postgres

In SQL gibt es zwei gängige Wege, um Kommentare zu schreiben. Je nachdem, ob du nur eine kurze Notiz machen willst oder einen ganzen Block an Code "stumm schalten" möchtest.

### 8.1 Mehrzeilige Kommentare (Block-Kommentare)

Wenn du mehrere Zeilen auf einmal auskommentieren willst, nutzt du die Kombination aus Schrägstrich und Sternchen. Das ist genau wie in **JavaScript** oder **CSS**.

```sql
/* ALLES HIER DRINNEN IST AUSKOMMENTIERT:
   Tabelle: pets
   Erstellt von: Mimi
   Zweck: Demo
*/
SELECT * FROM pets;

```

- **Start:** `/*`
- **Ende:** `*/`

---

### 8.2 Einzeilige Kommentare

Wenn du nur das Ende einer Zeile oder eine einzelne Zeile kommentieren willst, nutzt du zwei Bindestriche.

```sql
SELECT name FROM pets; -- Dies ist ein einzeiliger Kommentar
-- Noch eine Notiz hier

```

- **Syntax:** `--` (gefolgt von einem Leerzeichen für bessere Lesbarkeit)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
