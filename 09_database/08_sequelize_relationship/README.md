# 🔗 Sequelize Modellbeziehungen: am Beispiel Todo

## Das Herzstück relationaler Daten

Willkommen zum nächsten großen Schritt! In der Welt der SQL-Datenbanken liegt die wahre Power in den **Beziehungen** (Associations). Ohne sie wären Daten nur isolierte Listen ohne Kontext. Erst durch Verknüpfungen verstehen wir, welche Aufgabe zu welchem Nutzer gehört.

## 🎯 Lernziele

- **Identifizieren:** Du bestimmst den richtigen Beziehungstyp (1:1, 1:n, n:m).
- **Definieren:** Du implementierst Beziehungen in Sequelize mit `hasMany` und `belongsTo`.
- **Abfragen:** Du nutzt **Eager Loading** (`include`), um verknüpfte Daten effizient zu laden.

---

## 0. Rückblick: Was wir bereits wissen

Bevor wir die Tabellen verbinden, hier die Basics:

- **Primary Key (PK):** Der eindeutige "Ausweis" eines Datensatzes (z. B. `id`).
- **Foreign Key (FK):** Ein Feld (z. B. `user_id`), das auf die ID einer anderen Tabelle verweist. Er ist die "Brücke".
- **CRUD:** Wir wissen bereits, wie man Daten erstellt (**C**reate), liest (**R**ead), aktualisiert (**U**pdate) und löscht (**D**elete).

### Reflexion

1. "Ein **User** besitzt [einen / viele] **Todos?**" → (Antwort: ???)

2. "Ein **Todo** gehört zu [einem / vielen] **Usern?**" → (Antwort: ???)

---

## 1. Die drei Beziehungs-Arten

### 1.1 Die 1-zu-n Beziehung (Der Standardfall)

Ein User kann viele Aufgaben haben, aber jede Aufgabe gehört fest zu genau einem User.

- **`User.hasMany(Todo)`**: Ein User **hat viele** Todos.
  - Die `User.hasMany(Todo)`Assoziation bedeutet, dass eine Eins-zu-Viele-Beziehung zwischen `User` und besteht `Todo`, wobei der Fremdschlüssel im Zielmodell definiert ist `( Todo)`.

- **`Todo.belongsTo(User)`**: Ein Todo **gehört zu** einem User.
- _Datenbank-Check:_ Der Fremdschlüssel (`user_id`) landet immer in der "vielen"-Tabelle (hier: Todo).

> In diesem Beispiel haben wir die Modelle `User` und `Todo`. Wir möchten Sequelize mitteilen, dass zwischen ihnen eine **`Eins-zu-Viele-Beziehung`** besteht, was bedeutet, dass ein `User` viele `Todos` hat, während jeder `Todo` genau einem `User` angehört.

**Die wichtigste Vorgehensweise ist folgende:**

```ts
User.hasMany(Todo, {
  foreignKey: "user_id",
  as: "todos", // Dies ist sehr wichtig für die Abfrage im Frontend
  onDelete: "CASCADE", // Wenn User weg, dann auch seine Todos weg
});
Todo.belongsTo(User, {
  foreignKey: "user_id",
});
```

### 1.2 Die 1-zu-1 Beziehung (Selten)

Ein User hat genau ein Profil-Einstellungs-Objekt.

- **`User.hasOne(Settings)`** / **`Settings.belongsTo(User)`**

### 1.3 Die n-zu-m Beziehung (Für Fortgeschrittene)

Ein Todo kann viele **Tags** haben (z. B. _Privat_, _Dringend_), und ein Tag kann für viele verschiedene Todos gelten.

- **`Todo.belongsToMany(Tag)`** / **`Tag.belongsToMany(Todo)`**
- _Hinweis:_ Sequelize erstellt hier automatisch eine **Zwischentabelle** (z. B. `TodoTags`).

---

## 2. Praxis: User & Todo verknüpfen

### 2.1 Die Modelle (Schemas)

In TypeScript definieren wir unsere Modelle klar mit `declare`:

```ts
// models/User.ts
class User extends Model {
  declare id: number;
  declare username: string;
}

// models/Todo.ts
class Todo extends Model {
  declare id: number;
  declare title: string;
  declare done: boolean;
  declare user_id: number; // Hier sitzt der Fremdschlüssel!
}
```

### 2.2 Die Beziehung definieren (`models/index.ts`)

Damit Sequelize weiß, wie die Tabellen zusammenhängen, führen wir sie zentral zusammen, in einer anderen Datei:

```typescript
import User from "./User";
import Todo from "./Todo";

// 1. Ein User hat viele Todos
User.hasMany(Todo, {
  foreignKey: "user_id",
  as: "todos", // Alias für die Abfrage
  onDelete: "CASCADE", // Löscht Todos, wenn User gelöscht wird
});

// 2. Ein Todo gehört zu einem User
Todo.belongsTo(User, {
  foreignKey: "user_id",
});
```

---

![alt text](./assets/user_relatio_to_todo.png)

---

## 3. Die "Superkraft": Daten abfragen

Warum der Aufwand? Weil wir jetzt mit einem einzigen Befehl alles laden können (**Eager Loading**):

```typescript
// Hole User mit der ID 1 UND packe direkt alle seine Todos dazu
const userWithTodos = await User.findByPk(1, {
  include: [{ model: Todo, as: "todos" }],
});

console.log(userWithTodos.username);
console.log(userWithTodos.todos); // Ein Array aller zugehörigen Todos!
```

---

### Referenz

- [Associations](https://sequelize.org/docs/v6/core-concepts/assocs/)
- [Sequelize Associations](https://medium.com/@vinayak-singh/sequelize-associations-c8a87706ce1d)

### Aufgabe

-[260310-database_schema-relationship](https://classroom.github.com/a/NqD9GYe8)
