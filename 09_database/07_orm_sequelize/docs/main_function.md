## Server starten

### 1. Den Server starten & Tabellen synchronisieren (`src/index.ts`)

In der `index.ts` führen wir alles zusammen. Hier testen wir die Verbindung und lassen Sequelize die Tabellen automatisch in der Datenbank anlegen.

```ts
import { sequelize } from "./db";
import { Student } from "./models/Student"; // Dein Model importieren

async function main() {
  try {
    // 1. Verbindung testen
    await sequelize.authenticate();
    console.log("Verbindung zur Datenbank erfolgreich ✅");

    // 2. Tabellen synchronisieren
    // { force: true } löscht die Tabelle und erstellt sie neu (ideal zum Testen)
    // { alter: true } aktualisiert die Tabelle, ohne Daten zu löschen
    await sequelize.sync({ force: true });
    console.log("Tabellen wurden erfolgreich synchronisiert ✅");

    // 3. Test-Daten erstellen (optional)
    await Student.create({
      name: "Antonio",
      subject: "Informatik",
    });
    console.log("Test-Student gespeichert!");
  } catch (error) {
    console.error("Datenbank-Fehler ❌:", error);
  }
}

main();
```

---

### 2. Ausführung

Um dein Projekt zu starten, führe einfach diesen Befehl aus:

```bash
bun run src/index.ts

```

Hier kannst du auch in der `Package.json`-Datei deiner eigenen Skript erstellen

```json
"scripts": {
    "dev": "bun --watch src/index.ts",
    "start": "bun run src/index.ts"
  },
```

---

### Hinweise`sync()`

- **`sync()`**: Erstellt die Tabelle nur, wenn sie noch nicht existiert.
- **`sync({ force: true })`**: Vorsicht! Das löscht die gesamte Tabelle und erstellt sie leer neu. Das nutzen wir am Anfang der Entwicklung oft, um Änderungen am Schema sofort zu sehen.
- **`sync({ alter: true })`**: Versucht, die bestehende Tabelle an dein Modell anzupassen, ohne Daten zu löschen.

### Referenz

- [Sequelize Getting Started](https://sequelize.org/docs/v6/getting-started/)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
