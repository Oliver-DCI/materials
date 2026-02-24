### 1. Datenbank-Ebene (Database)

Auf dieser Ebene verwaltest du den Container für deine Tabellen.

| Operation  | Bedeutung             | SQL-Befehl                                             |
| ---------- | --------------------- | ------------------------------------------------------ |
| **Create** | Datenbank erstellen   | `CREATE DATABASE test;`                                |
| **Read**   | Datenbanken auflisten | `\l` (in psql) oder `SELECT datname FROM pg_database;` |
| **Update** | Datenbank umbenennen  | `ALTER DATABASE test RENAME TO "tes_new";`\*           |
| **Delete** | Datenbank löschen     | `DROP DATABASE test;`                                  |

\*_Hinweis: Namen mit Bindestrichen wie `test_1` müssen in Anführungszeichen gesetzt werden._

---

### 2. Tabellen-Ebene (Table / Struktur)

Hier definierst du das Layout deiner Daten.

| Operation  | Bedeutung               | SQL-Befehl                                                                                                   |
| ---------- | ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Create** | Tabelle erstellen       | `CREATE TABLE test_2 (id SERIAL PRIMARY KEY, name TEXT, preis DECIMAL);`                                     |
| **Read**   | Tabellenstruktur zeigen | `\d test_2` (in psql) oder `SELECT column_name FROM information_schema.columns WHERE table_name = 'test_2';` |
| **Update** | Tabelle umbenennen      | `ALTER TABLE test_2 RENAME TO test;`                                                                         |
| **Update** | Spalte hinzufügen       | `ALTER TABLE test ADD COLUMN kategorie TEXT;`                                                                |
| **Delete** | Tabelle sicher löschen  | `DROP TABLE IF EXISTS test;`                                                                                 |

---

### 3. Daten-Ebene (Data / Zeilen)

Das sind die eigentlichen Inhalte (CRUD im klassischen Sinne).

| Operation  | Bedeutung                 | SQL-Befehl                                                  |
| ---------- | ------------------------- | ----------------------------------------------------------- |
| **Create** | Zeile einfügen            | `INSERT INTO test (name, preis) VALUES ('Expresso', 2.50);` |
| **Read**   | Alle Daten abfragen       | `SELECT * FROM test;`                                       |
| **Read**   | Gefilterte Abfrage        | `SELECT * FROM test WHERE preis < 3.00;`                    |
| **Update** | Wert ändern               | `UPDATE test SET preis = 2.00 WHERE name = 'Expresso';`     |
| **Delete** | Spezifische Zeile löschen | `DELETE FROM test WHERE name = 'Expresso';`                 |

---

### Profi-Tipps zur Verbesserung:

1. **Anführungszeichen:** Nutze für Textwerte (Strings) immer **einfache** Anführungszeichen: `'Expresso'`.
2. **Sicherheit beim Löschen:** Nutze immer `IF EXISTS`, um Fehlermeldungen zu vermeiden, falls die Tabelle/Datenbank schon weg ist (`DROP TABLE IF EXISTS...`).
3. **Die WHERE-Klausel:** Sei bei `UPDATE` und `DELETE` extrem vorsichtig. Ohne `WHERE` überschreibst oder löschst du **alle** Daten in der Tabelle.

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
