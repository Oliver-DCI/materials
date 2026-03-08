# Sequelize - Modellabfragen & Finder

Sequelize gibt standardmäßig **Instanzen** der Modellklasse zurück. Diese enthalten neben den Daten auch viele interne Sequelize-Methoden (z. B. `.save()`, `.update()`).

> **Tipp für Performance:** Wenn du nur die reinen Daten für eine API-Antwort brauchst, nutze `{ raw: true }`. Das spart Arbeitsspeicher, da Sequelize die Daten nicht in komplexe Objekte "einpackt".

---

## 1. Die wichtigsten Finder-Methoden

### 1.1 `findByPk()` (Find by Primary Key)

Dies ist der schnellste Weg, um einen Datensatz anhand seiner **ID** (Primärschlüssel) zu finden.

```ts
// Sucht den Studenten mit id: 1
const student = await Student.findByPk(1);

if (!student) {
  console.log("Student nicht gefunden!");
} else {
  console.log(student.name);
}
```

### 1.2 `findOne()`

Gibt den **ersten** Datensatz zurück, der die Kriterien erfüllt. Wenn kein Treffer erzielt wird, ist das Ergebnis `null`.

```ts
const julian = await Student.findOne({
  where: { name: "Julian" },
});

// Wichtig: Ohne 'where' gibt findOne() einfach den allerersten Eintrag der Tabelle zurück.
```

### 1.3 `findOrCreate()`

Diese Methode ist extrem nützlich für Initialisierungen. Sie schaut nach, ob ein Eintrag existiert – wenn nicht, erstellt sie ihn.

**Rückgabewert:** Ein Array mit zwei Elementen: `[Instanz, Boolean]`.

```ts
const [user, created] = await Student.findOrCreate({
  where: { email: "julian@schule.de" }, // Suchkriterium
  defaults: {
    name: "Julian",
    subject: "Maths", // Diese Werte werden nur beim ERSTELLEN genutzt
  },
});

if (created) {
  console.log("Neuer User wurde angelegt!");
} else {
  console.log("User existierte bereits.");
}
```

---

## 2. Fortgeschrittene Finder (Zusatzinformationen)

Hier sind zwei weitere Methoden, die in der Praxis oft gebraucht werden, um Code einzusparen:

### 2.1 `findAndCountAll()`

Ideal für **Pagination** (Seitenzahl-Anzeige). Sie gibt sowohl die Daten als auch die Gesamtzahl der Treffer zurück.

```ts
const { count, rows } = await Student.findAndCountAll({
  where: { subject: "Maths" },
  limit: 10,
  offset: 0,
});

console.log(`Gefunden: ${count}`); // Gesamtzahl in der DB
console.log(rows); // Die 10 Datensätze für die aktuelle Seite
```

### 2.2 Aggregat-Methoden (Direkt-Abfragen)

Manchmal brauchst du keine Instanzen, sondern nur eine Zahl:

- **`count()`**: `await Student.count({ where: {...} })`
- **`max()` / `min()**`: `await Student.max('id')`
- **`sum()`**: `await Student.sum('grade', { where: {...} })`

---

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>
---
