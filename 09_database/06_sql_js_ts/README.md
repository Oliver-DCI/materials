# SQL Module: SQL mit TS verbinden am Beispiel Fullstack Todo App

Moderne Webanwendungen bestehen nicht nur aus schönen Benutzeroberflächen – sie leben von Daten.
Jede Aufgabe, jeder Nutzer, jede Änderung muss gespeichert, gelesen und verarbeitet werden.

Doch wie genau spricht eine Webanwendung eigentlich mit einer Datenbank?
Was passiert technisch zwischen einem Button-Klick im Browser und einem gespeicherten Eintrag in PostgreSQL?

Heute bauen wir Schritt für Schritt eine echte Fullstack-Todo-App.
Dabei verbinden wir **TypeScript** mit einer **PostgreSQL-Datenbank** – direkt über Server Actions in Next.js.

Unser Fokus liegt nicht auf Magie oder versteckten Tools, sondern auf dem Verständnis:

- Wie entsteht eine Datenbankverbindung?
- Wie funktionieren SQL-Befehle im echten Projekt?
- Was passiert im Hintergrund bei einem INSERT oder SELECT?
- Warum sind Transaktionen wichtig?

## was lernen wir heute?

Heute bauen wir eine moderne Fullstack-Anwendung mit:

- ⚛️ Next.js 15
- 🟦 TypeScript
- 🐘 PostgreSQL
- 🔁 Server Actions

Ohne API-Routes.
Ohne Framework-Magie.
Mit echtem Datenbankverständnis.

---

## 🎯 Ziele für heute

Am Ende dieses Tages sollt ihr:

✅ Verstehen, wie eine Web-App mit einer Datenbank spricht
✅ Eine PostgreSQL-Datenbank mit TypeScript verbinden
✅ Daten speichern (INSERT)
✅ Daten lesen (SELECT)
✅ Server Actions einsetzen
✅ Transaktionen verstehen (ACID-Grundidee)
✅ Eine saubere Projektstruktur erkennen

---

## Warum machen wir das?

Viele lernen nur:

```
React → Button → irgendwas passiert
```

Heute lernen wir:

```
UI → Server → Transaktion → Datenbank → Antwort → UI
```

Das ist echtes Fullstack-Denken.

---

## 🏗 Projektstruktur

```
src/
  actions
  app/
    page.tsx
  components/
    TodoItem
    TodoList
  db/
    client.ts
    schema.ts
  lib/
    todo/
      repository.ts
    types.ts
  .env.local
```

Diese Trennung ist wichtig.

---

## Tools

```bash
bun add postgres
```

## 📦 db/client.ts

Hier verbinden wir unsere App mit PostgreSQL.

```ts
import postgres from "postgres";

const globalForDb = globalThis as unknown as {
  sql: ReturnType<typeof postgres> | undefined;
};

export const sql = globalForDb.sql ?? postgres(process.env.DATABASE_URL!);

if (process.env.NODE_ENV !== "production") {
  globalForDb.sql = sql;
}
```

🔎 Was lernen wir hier?

- Was ist eine DB-Connection?
- Was ist eine Umgebungsvariable?
- Warum committen wir keine `.env` Datei?

📖 Mehr Infos:

- PostgreSQL: [https://www.postgresql.org/docs/](https://www.postgresql.org/docs/)
- npm postgres client: [https://www.npmjs.com/package/postgres](https://www.npmjs.com/package/postgres)

---

## 🗄 db/schema.ts

In PostgreSQL ist ein Schema wie ein Ordner innerhalb einer Datenbank.
Ein Schema hilft dir, Tabellen logisch zu organisieren.

```ts
import { sql } from "./client";

export async function initDB() {
  await sql`
    CREATE TABLE IF NOT EXISTS todo (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      done BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;
}
```

🔎 Was lernen wir hier?

- Tabellenstruktur
- Datentypen
- Primary Keys
- Default Values

Das ist die Grundlage jeder Business-Software.

📖 SQL Basics:

- [https://www.w3schools.com/sql/](https://www.w3schools.com/sql/)
- [https://sqlbolt.com/](https://sqlbolt.com/)

---

## 🔁 lib/todo/repository.ts

Hier passiert die Logik unserer Datenbank.

```ts
export async function createTodoDB(title: string) {
  await sql.begin(async (tx: any) => {
    await tx`
      INSERT INTO todo (title)
      VALUES (${title})
    `;
  });
}
// toggleTodo()
// deleteTodo()
```

🔎 Was lernen wir hier?

- Server Actions für SQL
- Transaktionen
- Warum ACID wichtig ist

---

# 🛡 Was ist ACID?

ACID beschreibt Eigenschaften von Transaktionen:

- **A**tomicity → Alles oder nichts
- **C**onsistency → Daten bleiben gültig
- **I**solation → Keine gegenseitige Störung
- **D**urability → Gespeichert heißt gespeichert

📖 Mehr dazu:
[https://www.postgresql.org/docs/current/tutorial-transactions.html](https://www.postgresql.org/docs/current/tutorial-transactions.html)

---

## Server Actions – Modernes Next.js

Statt:

```
Frontend → API Route → DB
```

Nutzen wir:

```
Form → Server Action → DB
```

### ID an eine Server Action schicken

**Beispiel:** `delete`

```tsx
<form action={deleteTodo}>
  <input type="hidden" name="id" value={todo.id} />
  <button>Delete</button>
</form>
```

**Server Action:**

```tsx
export async function deleteTodo(formData: FormData) {
  const id = formData.get("id");

  await sql`
    DELETE FROM app.todos
    WHERE id = ${id}
  `;
}
```

**Ablauf:** Browser → schickt ID → Server Action → SQL → löscht Datensatz.

Kein fetch
Kein JSON
Kein Express

📖 Offizielle Doku:
[https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions)

---

### Aufgabe

- Heute gibt es keine Aufgabe
