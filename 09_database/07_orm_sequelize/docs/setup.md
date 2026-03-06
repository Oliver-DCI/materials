# 🛠️ Setup: Sequelize mit PostgreSQL einrichten

Um Sequelize in einem Projekt zu nutzen, müssen wir das ORM und den passenden Datenbank-Treiber installieren.

### 1. Installation

Wir nutzen **Bun** (oder npm) für die Installation. Wir benötigen das ORM selbst und die Treiber für PostgreSQL.

```bash
bun init
bun add sequelize pg pg-hstore

```

**Was haben wir installiert?**

- `sequelize`: Das Haupt-Framework (ORM).
- `pg`: Der "Driver", der es Node.js erlaubt, mit PostgreSQL zu sprechen.
- `pg-hstore`: Ein Hilfspaket, das Sequelize benötigt, um komplexe Datenstrukturen in Postgres zu speichern.

---

### 2. Projektstruktur

Eine saubere Ordnerstruktur hilft dabei, die Logik (Modelle) von der Konfiguration (Datenbank) zu trennen.

```bash
project/
│
├── src/
│   ├── db          # Initialisierung der Sequelize-Verbindung
|
│   ├── models/        # Hier liegen alle Tabellen-Definitionen (z.B. Student.ts)
│   └── index.ts       # Haupteinstiegspunkt (Main-Datei)
│
├── .env               # Zugangsdaten (DATABASE_URL)
├── tsconfig.json      # TypeScript-Konfiguration
└── package.json

```

---

### 3. Datenbank vorbereiten

Bevor wir den Code starten, muss die Datenbank in PostgreSQL existieren. Erstelle sie über dein Terminal oder ein Tool wie DBeaver/pgAdmin:

```sql
CREATE DATABASE sequelize_todo;

```

Erstelle danach eine `.env` Datei im Hauptverzeichnis:

```bash
# Aufbau: postgres://BENUTZERNAME:PASSWORT@localhost:PORT/DATENBANKNAME
DATABASE_URL="postgres://dein_user:dein_passwort@localhost:5432/sequelize_todo"

```

---

### 4. Die Verbindung einrichten (`src/db.ts`)

Hier erstellen wir die **Sequelize-Instanz**. Das ist das Objekt, über das später alle Datenbank-Befehle laufen.

```ts
import { Sequelize } from "sequelize";

// Wir laden die URL aus der .env Datei
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error("DATABASE_URL ist nicht in der .env definiert!");
}

export const sequelize = new Sequelize(dbUrl, {
  dialect: "postgres", // Wir sagen Sequelize, dass wir Postgres nutzen
  logging: false, // Setze auf 'console.log', um die SQL-Befehle im Terminal zu sehen
});
```

---

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
