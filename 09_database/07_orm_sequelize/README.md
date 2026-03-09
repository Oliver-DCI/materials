# SQL - Modul : Object Relational Mapping (ORM) mit Sequelize

![alt text](./assest/sequelize_nodejs.png)

### Lernziele

- **Einführung:** was ist ein ORM?
- **Modellierung:** vom Objekt zum Schema
  - Wie eine JS-Klasse zur Datenbank-Tabelle wird
- **Boilerplate:** Verbinndung zum Server und Synchronisation
- **Schemas:** erstellen, lesen

## 0. Bis jetzt

- SQL besteht aus Tabellen, Spalten, Zeile , usw.
- SQL-Klaseln verwenden für die Abfragen, Änderungen, also **CRUD**
- In JavaScript/TypeScript sind bereist Objekte, Arrays und dies möchten wir man auch verwenden
- **Was machen wir?**, ein Objekt in OPP haben, und **Wie kann man dies in SQL umschreiben?**

```ts
// Erstelle ein Todo in OPP
const todo = await Todo.create({ title: "sequelize lernen" });
//... usw.
```

- Wir brauchen eine Bibliothek, die uns die möglöickkeiet gibt, deies Objekte zu verwenden,
  um mit dem Datenbanken zu interagairen

## 1. was ist ein ORM (Object-Relational Mapping)

Ein **ORM** **(Object-Relational Mapping)** ist eine Programmiertechnik, die eine Verbindung zwischen:

- **Objekten im Programmcode** (z. B. in TypeScript, Java, Python) und **Tabellen in einer relationalen Datenbank** (z. B. PostgreSQL, MySQL) hergestellt.

Mit einem ORM kannst du mit **Klassen und Objekten arbeiten**, anstatt direkt SQL-Befehle zu schreiben, wie:

```sql
-- Erstelle ein Todo
INSERT INTO todos (title) VALUES ('Sequelize lernen');

```

### 1.1 Grundidee

| **Programm OPP** (Object Orientierte Programmierung) | **Datenbank (SQL)** |
| ---------------------------------------------------- | ------------------- |
| Klasse                                               | Tabelle             |
| Objekt                                               | Datensatz (Row)     |
| Eigenschaft                                          | Spalte (Column)     |

---

**Beispiel einer Klasse im OPP:** für eine die Klasse `Student`

```ts
class Student {
  id: number;
  name: string;
  subject: string;
}
```

**Diese Klasse entspricht einer Tabelle `student` in SQL**

```sql
CREATE TABLE student (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  subject VARCHAR(100)
);
```

### 1.2 Kernkonzepte des ORM

**Abbildung (Mapping)**

EIn ORM sorg für die automatische Synchronosation:

- **Klassen -> Tabellen ab**
- **Attribute -> Spalten**
- **Instanzen (Objekte) -> Datensätze (Zeilen)**

**Abstraktion**

Es stellt eine Schicht bereit, die datenbankagnostisch ist. Das bedeutet: Du schreibst JavaScript/TypeScript, und das ORM übersetzt es in den richtigen SQL-Dialekt (MySQL, Postgres, SQLite etc.).

**Statt manueller SQL-Klauseln:**

```sql

SELECT * FROM users;
```

**nutz du einfach Methoden:**

```ts
const allUsers = await User.findAll();
```

#### ✅ Vorteile

- **Schnellere Entwicklung:** Weniger manueller "Boilerplate-Code", da Standard-SQL-Statements automatisch generiert werden.
- **Wartbarkeit:** Datenbankinteraktionen erfolgen direkt im Programmcode (OOP). Der Code ist dadurch oft lesbarer und einfacher zu pflegen.
- **Sicherheit:** Schutz vor **SQL-Injection** ist standardmäßig eingebaut (durch automatische Parameter-Bereinigung).
- **Datenbank-Agnostik:** Ein Wechsel von MySQL zu PostgreSQL erfordert oft nur eine kleine Änderung in der Konfiguration, keinen neuen SQL-Code.

#### ⚠️ Nachteile & Herausforderungen

- **Performance-Overhead:** Bei sehr komplexen Abfragen (viele Joins) erzeugt das ORM manchmal ineffizienten SQL-Code.
- **Lernkurve:** Man muss nicht nur SQL, sondern auch die spezifische API und Konfiguration des Frameworks beherrschen.
- **Abstraktionsverlust:** Für hochgradig optimierte High-Performance-Abfragen ist "Raw SQL" (direktes SQL) dem ORM oft überlegen.

---

## 2. Anwendung in Node.js

Die populärsten **ORM-Bibliotheken** für SQL-Datenbanken (PostgreSQL, MySQL, SQLite, MSSQL) in der Node.js-Welt sind **Sequelize**, **Prisma** und **TypeORM**. Sie ermöglichen die Interaktion mit Datenbanken über JavaScript/TypeScript-Objekte anstelle von "Raw SQL".

### 2.1 Sequelize: Das Kraftpaket

**Sequelize** ist eine moderne, Promise-basierte ORM-Bibliothek für Node.js. Sie bietet umfassende Unterstützung für Transaktionen, Relationen (Beziehungen zwischen Tabellen), Datenbank-Migrationen und eine mächtige Validierungsschicht.

### 2.2 Die Übersetzung: Objekt → SQL

Ein ORM fungiert als "Dolmetscher". Wenn du im JavaScript-Code eine Aktion ausführst:

```typescript
// Ein neues Objekt in der Anwendung
const newStudent = await Student.create({
  name: "Jutta",
  subject: "JavaScript",
});
```

Erzeugt Sequelize im Hintergrund automatisch den passenden SQL-Befehl:

```sql
INSERT INTO students (name, subject)
VALUES ('Jutta', 'JavaScript');

```

Durch diese Abstraktion entfallen manuelle, fehleranfällige SQL-Abfragen im App-Code.

---

### 2.3 Definition eines Schemas (Model)

1. SELECT:()
   ![alt text-](./assest/image.png)

---

**Zusammengefasst:**

> Sequelize-ORM ist die Brücke von Objekten und Datenbanken, denn es vereinfacht die
> Datenverwaltung und die Wartbarkeit des Codes.

### 2.3 Schema erstellen

**Schritte zur Nutzung:**

1. [Setup](./docs/setup.md)
2. [von Sequelize Code zu SQL](./docs/sequelize_to_sql.md)
3. [Modelle erstellen](./docs/modelle_erstellen.md)
4. [Main-Funktion implementieren](./docs/main_function.md)
5. [CRUD - Operatione](./docs/crud.md)
6. [Modellabfrage - Suchfunktionen](./docs/search_function.md)

### Zusammenfassung

Ein ORM:

- reduziert SQL-Code
- macht Code objektorientiert
- verbessert Lesbarkeit
- verhindert viele SQL-Fehler
- ist gut für große Anwendungen

---

### Referenz

- [Was ist Object-Relational Mapping (ORM)](https://www.it-schulungen.com/wir-ueber-uns/wissensblog/was-ist-object-relational-mapping-orm.html)
- [Was ist ein ORM-Tool?- Video](https://www.youtube.com/watch?v=wIp3veR_9Ag)

### Sequilize

- [Sequilize](https://sequelize.org/)
- [Sequelize](https://www.npmjs.com/package/sequelize)
- [Sequelize ORM Explained: A Beginner's Guide for Node.js](https://www.youtube.com/watch?v=KmumyNRSpXs)
- [sequelize-typescript](https://www.npmjs.com/package/sequelize-typescript)

### Validierung

- [Validations & Constraints](https://sequelize.org/docs/v6/core-concepts/validations-and-constraints/)
- [Sequelize & Typescript](https://sequelize.org/docs/v6/other-topics/typescript/)
- [Model Querying - Basics](https://sequelize.org/docs/v6/core-concepts/model-querying-basics/)
- [Simple UPDATE/DELETE queries](https://sequelize.org/docs/v6/core-concepts/model-querying-basics/#simple-update-queries)

### Aufgabe

[260309-database_schema_coffeshop](https://classroom.github.com/a/xK2zjKcN)
