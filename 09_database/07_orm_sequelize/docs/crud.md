# Sequelize - CRUD Abfragen (Spickzettel)

In diesem Guide nutzen wir das Model **`Student`** mit den Feldern: `id`, `name`, `email` und `subject`.

## 1. CREATE (Erstellen)

### 1.1 Ein einzelnes Objekt - `Model.create()`

`Model.create()` kombiniert `build()` (Objekt im Speicher erstellen) und `save()` (in die DB schreiben) in einem Schritt.

```ts
// Erstellt einen neuen Datensatz
const student = await Student.create({
  name: "Julian",
  email: "julian@example.com",
  subject: "Maths",
});
```

### 1.2 Mehrere Objekte gleichzeitig - `Model.bulkCreate()`

Wenn du eine Liste (Array) von Objekten hast, ist `bulkCreate` performanter als viele einzelne Aufrufe.

```ts
const students = await Student.bulkCreate([
  { name: "Jan", email: "jan@web.de", subject: "IT" },
  { name: "David", email: "dave@web.de", subject: "Physics" },
]);
```

---

## 2. READ (Lesen)

### 2.1 Alles lesen - `Model.findAll()`

Entspricht einem `SELECT * FROM students;`.

```ts
const allStudents = await Student.findAll();
```

### 2.2 Bestimmte Spalten wählen - `attributes`

Nutze dies, um die Datenmenge zu begrenzen (z. B. keine Passwörter mitsenden).

```ts
// SELECT name, subject FROM students;
const list = await Student.findAll({
  attributes: ["name", "subject"],
});
```

### 2.3 Den ersten Treffer finden - `Model.findOne()`

Gibt ein einzelnes Objekt zurück (oder `null`, wenn nichts gefunden wurde).

```ts
const oneStudent = await Student.findOne({
  where: { name: "Julian" },
});
```

### 2.4 Filtern mit `where` & Operatoren

Für komplexere Filter musst du die Operatoren (`Op`) von Sequelize importieren.

```ts
import { Op } from "sequelize";

const results = await Student.findAll({
  where: {
    subject: "Maths",
    // Name ist Jan ODER Julia
    name: { [Op.or]: ["Jan", "Julian"] },
  },
});
```

---

## 3. UPDATE (Aktualisieren)

In Sequelize gibt es zwei gängige Wege, Daten zu ändern: Entweder direkt über das Model (für einen oder mehrere Datensätze) oder über eine spezifische Instanz.

### 3.1 Die `Model.update()` Methode

Diese Methode sendet einen `UPDATE`-Befehl direkt an die Datenbank. Sie ist effizient, wenn du einen oder viele Datensätze gleichzeitig ändern willst, ohne sie vorher laden zu müssen.

> **Wichtig:** Das `update`-Statement benötigt fast immer eine `where`-Klausel. Ohne diese würden **alle** Zeilen in der Tabelle überschrieben!

```ts
// UPDATE students SET name = 'Julian' WHERE id = 1;
await Student.update(
  { name: "Julian" }, // Felder, die geändert werden sollen
  {
    where: { id: 1 }, // Bedingung: Welcher Datensatz ist betroffen?
  },
);
```

### 3.2 Update über eine Instanz (`save()`)

Häufig suchst du erst nach einem Datensatz, bearbeitest die Eigenschaften des Objekts und speicherst es dann. Dies ist "objektorientierter" und sicher, da du genau weißt, welche Instanz du bearbeitest.

```ts
// 1. Datensatz anhand des Primärschlüssels (ID) finden
const student = await Student.findByPk(2);

if (student) {
  // 2. Eigenschaften am Objekt ändern (noch nicht in der DB)
  student.email = "test@example.org";
  student.subject = "Physics";

  // 3. Änderungen dauerhaft in die Datenbank schreiben
  await student.save();
}
```

---

### Vergleich: Wann nutze ich was?

| Methode               | Vorgehensweise                                       | Anwendungsfall                                                                                             |
| --------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **`Model.update()`**  | Schickt direkt ein SQL-Kommando.                     | Wenn du die ID kennst oder viele Datensätze auf einmal ändern willst (z. B. alle "Maths" zu "Science").    |
| **`instance.save()`** | Lädt erst das Objekt, ändert es lokal und speichert. | Wenn du erst prüfen musst, ob der User existiert, oder Logik auf die Daten anwendest, bevor du speicherst. |

---

## 4. Inkrementieren & Dekrementieren (Zusatz)

Sequelize bietet eine praktische Kurzform, um numerische Werte (wie Fehlversuche beim Login oder Punkte) zu erhöhen, ohne den aktuellen Wert erst auslesen zu müssen:

```ts
const student = await Student.findByPk(1);
// Erhöht die ID oder ein anderes Feld um 1
await student.increment("age", { by: 1 });
```

## 4. DELETE (Löschen)

### 4.1 Datensätze löschen - `Model.destroy()`

Auch hier ist die `where`-Bedingung entscheidend.

```ts
// Löscht den Studenten mit der ID 1
await Student.destroy({
  where: { id: 1 },
});

// Alle Mathe-Studenten löschen
await Student.destroy({
  where: { subject: "Maths" },
});
```

---

## 5. Sortierung & Paginierung

### 5.1 Sortieren (`order`) und Limitieren (`limit`)

Wichtig für Ranglisten oder um die Datenbank zu schonen.

```ts
const topStudents = await Student.findAll({
  order: [["name", "DESC"]], // Alphabetisch absteigend
  limit: 10, // Nur die ersten 10
  offset: 0, // Startpunkt (wichtig für Pagination)
});
```

---

### Referenz

- [Modellabfragen – Grundlagen](https://sequelize.org/docs/v6/core-concepts/model-querying-basics/)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>
---
