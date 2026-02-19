# SQL Server Setup

## 🐘 Guide: PostgreSQL Installation & Setup

Dieses Guide hilft dir, PostgreSQL auf deinem Rechner zu installieren und deinen ersten Datenbank-Benutzer anzulegen.

## 1. Installation

### 🐧 Linux (Ubuntu/Debian)

1. **Paketquellen aktualisieren & installieren:**

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib

```

2. **Status prüfen:** bzw. **starten**(Ubuntu/devian)
   Postgres startet automatisch als Hintergrunddienst (Daemon).

```bash
sudo systemctl start postgresql

sudo systemctl status postgresql

```

### 🪟 Windows

1. Lade den Installer von [EnterpriseDB](https://www.enterprisedb.com/downloads/postgres-postgresql-downloads) herunter.
2. Wähle die aktuellste Version (z.B. v15 oder v16).
3. **Wichtig:** Während der Installation wirst du nach einem Passwort für den Superuser `postgres` gefragt. **Schreib es dir auf!**
4. Mitinstalliert wird meist "pgAdmin" (grafische Oberfläche) und "Stack Builder".

### 🍎 macOS

Am einfachsten via [Homebrew](https://brew.sh/):

1. **Installieren:**

```bash
brew install postgresql@15

```

2. **Dienst starten:**

```bash
brew services start postgresql@15

```

---

## 2. In psql einloggen - Der erste Login

Standardmäßig schlagen Befehle wie einfach nur `psql` oft fehl, da Postgres versucht, dich mit deinem Betriebssystem-Namen einzuloggen.

### 2.1 Der sichere Weg unter Linux/Mac:

Nutze den Standard-Admin-User `postgres`, um ins System zu kommen:

```bash
sudo -u postgres psql


```

_Wenn du im Terminal `postgres=#` siehst, bist du drin!_

---

### 2.2 Direkte Anmeldung ohne `sudo`

Gib folgenden Befehl in dein Terminal ein:

```bash
psql postgres

```

_Wenn du im Terminal `postgres=#` siehst, bist du drin!_

**Terminologie**

- `psql` ist das Kommandozeilen-Tool
- `postgres`: Postgres (PostgreSQL) ist der Datenbankserver

### 2. 3. Einen eigenen Lern-User erstellen(Nicht zwingen)

Damit du nicht immer `sudo` nutzen musst, erstellen wir jetzt einen eigenen Benutzer für deine Übungen. Ersetze `dein_name` und `dein_passwort` durch deine Daten.

Tippe diese Befehle direkt in der **psql-Konsole** ein (vergiss das Semikolon `;` am Ende nicht!):

```sql
-- 1. Neuen Benutzer anlegen
CREATE USER dein_name WITH PASSWORD 'dein_passwort';

-- 2. Berechtigung geben, Datenbanken zu erstellen
ALTER USER dein_name CREATEDB;

-- 3. Eine eigene Test-Datenbank erstellen
CREATE DATABASE meine_uebung OWNER dein_name;

```

Um die Konsole zu verlassen, tippe: `\q`

---

### 2.4 Benutzer (Role) erstellen

Technischer Begriff: **role**

```sql
CREATE ROLE testuser WITH LOGIN PASSWORD 'secret';

```

Oder mit Rechten zum Erstellen von Datenbanken:

```sql
CREATE ROLE testuser WITH LOGIN PASSWORD 'secret' CREATEDB;

```

## 3. Verbindung testen

Jetzt kannst du dich ganz einfach ohne `sudo` mit deiner neuen Datenbank verbinden:

```bash
psql -U dein_name -d meine_uebung -h localhost -W

```

_(Das `-W` erzwingt die Passwortabfrage)_

---

### 3.1 Hilfreiche psql-Kurzbefehle

Einmal eingeloggt, helfen dir diese "Backslash-Befehle":

Hier ist eine übersichtliche Tabelle mit den wichtigsten **psql-Meta-Kommandos**:

| Kommando | Beschreibung                                        | Kontext            |
| -------- | --------------------------------------------------- | ------------------ |
| `\l`     | Listet alle Datenbanken auf                         | Datenbankübersicht |
| `\dt`    | Listet alle Tabellen in der aktuellen Datenbank auf | Schema / Tabellen  |
| `\du`    | Listet alle Benutzer (Roles) auf                    | Benutzerverwaltung |
| `\q`     | Beendet `psql`                                      | Sitzung beenden    |

---

# 4. Läuft PostgreSQL? 🔎

## 🐧 Ubuntu (Linux – systemd)

### Status prüfen

```bash
sudo systemctl status postgresql
```

Wenn alles korrekt läuft, siehst du:

```
active (running)
```

### Dienst steuern

| Aktion     | Befehl                              |
| ---------- | ----------------------------------- |
| Starten    | `sudo systemctl start postgresql`   |
| Stoppen    | `sudo systemctl stop postgresql`    |
| Neustarten | `sudo systemctl restart postgresql` |
| Status     | `sudo systemctl status postgresql`  |

---

## 🍎 macOS (Homebrew)

Wenn PostgreSQL mit **Homebrew** installiert wurde:

### 1. Alle Dienste anzeigen

```bash
brew services list
```

Du solltest z. B. sehen:

```
postgresql@15 started
```

### 2. Status eines bestimmten Dienstes prüfen

```bash
brew services info postgresql@15
```

### Dienst steuern

| Aktion     | Befehl                             |
| ---------- | ---------------------------------- |
| Starten    | `brew services start postgresql`   |
| Stoppen    | `brew services stop postgresql`    |
| Neustarten | `brew services restart postgresql` |
| Status     | `brew services list`               |

---

## 5. Eigene Datenbank erstellen (z. B. `test`, `shop`)

### 5.1 In PostgreSQL einloggen

#### Ubuntu:

```bash
sudo -u postgres psql
```

#### macOS:

```bash
psql postgres
```

Jetzt befindest du dich in:

```
postgres=#
```

Das ist die Standard-Datenbank.

---

### 5.2 Neue Datenbank erstellen

Beispiel: Datenbank **test**

```sql
CREATE DATABASE test;
```

Beispiel: Datenbank **shop**

```sql
CREATE DATABASE shop;
```

Wenn alles funktioniert, erscheint:

```
CREATE DATABASE
```

---

## 5.3 Alle Datenbanken anzeigen

```sql
\l
```

Jetzt solltest du `test` oder `shop` in der Liste sehen.

---

## 6. Von `postgres` nach `test` wechseln

### 6.1 Wechseln mit `\c` (connect)

```sql
\c test
```

Jetzt ändert sich die Anzeige:

```
test=#
```

Das bedeutet:
Du arbeitest jetzt in der Datenbank **test**.

---

#### Beispiel: Zurück zu `postgres`

```sql
\c postgres
```

---

### 🧭 Übersicht: Navigation in psql

| Aktion                      | Befehl                       |
| --------------------------- | ---------------------------- |
| Datenbank erstellen         | `CREATE DATABASE name;`      |
| Alle Datenbanken anzeigen   | `\l`                         |
| Datenbank wechseln          | `\c datenbankname`           |
| Aktuelle Datenbank anzeigen | `SELECT current_database();` |
| psql verlassen              | `\q`                         |

---

### 6.2 Datenbank löschen

```sql
DROP DATABASE test;

```

Danach existiert die Datenbank nicht mehr.

## Visualisierung

```psql
PostgreSQL Server
│
├── postgres (database)
├── test (database)
│     ├── customer (table)
│     ├── orders (table)
│     └── products (table)
│
└── shop (database)
      └── customer (table)

```

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
