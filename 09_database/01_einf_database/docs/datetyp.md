### 📊 SQL-Datentypen: Die Bausteine deiner Tabellen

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

### 💡 Tipps

- **SERIAL vs. INTEGER:** Ein `SERIAL` ist eigentlich ein `INTEGER`, der sich aber wie von Zauberhand selbst ausfüllt. Man muss beim `INSERT` keinen Wert für `SERIAL`-Spalten angeben.
- **Warum nicht überall TEXT?** Theoretisch könnte man fast alles als Text speichern (auch Zahlen). Aber: Mit Text kann man nicht rechnen! Du kannst kein Durchschnittsalter berechnen, wenn das Alter als "TEXT" gespeichert ist.
- **BOOLEAN in SQL:** In PostgreSQL schreibst du einfach `true` oder `false` (ohne Anführungszeichen).
- **DATE Format:** SQL erwartet das Datum fast immer im Format **'YYYY-MM-DD'** (in Anführungszeichen).

---

### Beispiel: Die perfekte Tabelle bauen

Hier siehst du alle Datentypen im Einsatz für eine Behandlungs-Historie:

```sql
CREATE TABLE medical_record (
    id SERIAL PRIMARY KEY,           -- ID wird automatisch vergeben
    pet_name VARCHAR(50),            -- Name hat eine Grenze
    description TEXT,                -- Behandlung kann sehr lang sein
    cost DECIMAL(10,2),              -- Preis (z.B. 45.99)
    is_emergency BOOLEAN,            -- Notfall? true oder false
    treatment_date DATE              -- Wann fand es statt?
);

```

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
