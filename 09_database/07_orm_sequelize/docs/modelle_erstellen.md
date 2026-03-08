## 1. Grundlagen des Modells

![alt text](../assest/Ebene.png)

### 1.1 Die Klasse `Student` erstellen

Ein Modell ist das Herzstück von Sequelize. Es ist eine **Abstraktion**, die eine Tabelle in deiner Datenbank repräsentiert. In Sequelize ist ein Modell eine Klasse, die von der Basis-Klasse `Model` erbt.

In TypeScript nutzen wir das `declare`-Schlüsselwort. Damit sagen wir TypeScript: _"Diese Eigenschaften existieren später in der Datenbank, aber erstelle hier im JavaScript-Code kein neues Feld, da Sequelize das intern verwaltet."_

```ts
import { Model, DataTypes } from "sequelize";
import { sequelize } from "./database"; // Hier importieren wir die aktive DB-Verbindung

// Die Klasse Student repräsentiert die Struktur einer einzelnen Zeile in der Tabelle
class Student extends Model {
  declare id: number; // Eindeutige ID (Primary Key)
  declare name: string; // Name des Studenten
  declare subject: string; // Studienfach
}
```

### 1.2 DataTypes (Datentypen) verwenden

Jede Spalte in der Datenbank benötigt einen festen Datentyp. Sequelize übersetzt diese in das richtige Format für deine SQL-Datenbank (z. B. MySQL oder PostgreSQL).

Hier sind die wichtigsten Typen im Überblick:

| Sequelize Typ       | SQL-Entsprechung | Beschreibung                          |
| ------------------- | ---------------- | ------------------------------------- |
| `DataTypes.STRING`  | `VARCHAR(255)`   | Für kurzen Text (Namen, E-Mails)      |
| `DataTypes.TEXT`    | `TEXT`           | Für sehr langen Text (Beschreibungen) |
| `DataTypes.INTEGER` | `INTEGER`        | Für ganze Zahlen (IDs, Alter)         |
| `DataTypes.BOOLEAN` | `TINYINT(1)`     | Für Wahrheitswerte (true/false)       |
| `DataTypes.FLOAT`   | `FLOAT`          | Für Kommazahlen                       |

---

### 1.3 Das Schema initialisieren (`Student.init`)

Mit der Methode `.init()` verknüpfen wir die TypeScript-Klasse mit der tatsächlichen Datenbank-Struktur. Hier legen wir Regeln fest (Constraints & Validations).

```ts
Student.init(
  {
    // 1. Spalten-Definitionen (Was soll in die Tabelle?)
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true, // Die DB zählt die ID automatisch hoch (1, 2, 3...)
      primaryKey: true, // Markiert die Spalte als eindeutigen Schlüssel
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false, // Pflichtfeld: Darf in der DB nicht leer (null) sein
      validate: {
        len: [2, 50], // Validierung: Der Name muss 2 bis 50 Zeichen lang sein
      },
    },
    subject: {
      type: DataTypes.STRING,
      defaultValue: "General Studies", // Wird gesetzt, wenn kein Wert angegeben wird
    },
  },
  {
    // 2. Konfigurations-Optionen (Wie soll die Tabelle heißen?)
    sequelize, // Die Datenbank-Verbindung
    modelName: "Student", // Name des Modells innerhalb von Sequelize
    tableName: "students", // Tatsächlicher Name der Tabelle in der SQL-Datenbank
    underscored: true, // Nutzt snake_case (created_at) statt camelCase (createdAt)

    // Mapping der Zeitstempel:
    // Wir sagen Sequelize, dass die JS-Eigenschaften 'createdAt' in der DB 'created_at' heißen
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);
```

### Zusammenfassung für die Studierenden

- **Klasse:** Definiert, wie wir im Code mit den Daten arbeiten (Methoden & Typen).
- **Init:** Definiert, wie die Daten physikalisch in der Datenbank gespeichert werden.
- **Validation:** Schützt die Datenbank vor "Müll-Daten" (z. B. Namen, die nur 1 Zeichen lang sind).

---

### Referenz

1. [Sequelize Dokumentation: Model Basics](https://sequelize.org/docs/v6/core-concepts/model-basics/)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
