# Todo App — Next.js Fullstack Einführung

## Projektübersicht

Dieses Projekt ist eine **minimale Fullstack Todo-App**, die als Einführung in moderne Webentwicklung mit **Next.js App Router** dient.

Die Anwendung erlaubt:

- Todos erstellen
- Todos anzeigen
- Todos als erledigt markieren
- Todos löschen

Dabei verwenden wir einen **echten Fullstack-Ansatz in einer einzigen Codebasis**.

---

## Verwendete Technologien

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- MongoDB
- Mongoose
- Server Actions
- lucide-react

---

## Motivation

Wir kennen bereits:

- React
- TypeScript
- Tailwind

Der nächste Schritt ist zu verstehen, wie man:

- Frontend und Backend verbindet
- Daten persistent speichert
- Serverlogik schreibt
- moderne Fullstack-Patterns nutzt

Früher brauchte man dafür typischerweise:

- Express Server
- REST API
- Frontend App
- Fetch Calls
- State Synchronisation

Mit Next.js ist das heute deutlich einfacher.

Dieses Projekt zeigt den **einfachsten möglichen Einstieg in Fullstack-Entwicklung**.

---

## Lernziele

- verstehen, wie Next.js Fullstack ermöglicht
- mit MongoDB über Mongoose arbeiten können
- Server Actions einsetzen können
- Daten aus der Datenbank rendern
- Formulare mit Serverlogik verbinden
- den Unterschied zwischen Client und Server Code verstehen

---

## Projektstruktur

```bash
app/
  actions/
    todoActions.ts
  page.tsx

components/
  TodoForm.tsx
  TodoList.tsx

lib/
  mongodb.ts

models/
  Todo.ts

types/
  todo.ts
```

---

## Installation

```bash
bun create next-app todo_app

```

MongoDB lokal starten:

```bash
mongod
```

.env.local:

```
MONGODB_URI=mongodb://127.0.0.1:27017/todoapp
```

---

## Was sind Server Actions?

Server Actions sind eine neue Next.js Funktion, mit der wir **Serverlogik direkt aus React-Komponenten aufrufen können**.

Beispiel:

```ts
"use server";

export async function createTodo(formData: FormData) {
  await Todo.create({ title: formData.get("title") });
}
```

Und im Formular:

```tsx
<form action={createTodo}>
```

Next.js übernimmt automatisch:

- Request Handling
- API Routing
- Serialisierung
- Server Execution

Ohne API-Route.

---

## Warum brauchen wir keinen Server?

Next.js bringt bereits alles mit:

- Node.js Runtime
- Routing System
- Server Execution Layer
- Rendering Engine

Server Actions laufen direkt auf dem Next.js Server.

Das bedeutet:

```
Next.js = Frontend + Backend
```

Wir müssen keinen Express Server erstellen.

---

## Fullstack Flow

Der Datenfluss in dieser App:

```
Form submit
   ↓
Server Action
   ↓
Mongoose
   ↓
MongoDB
   ↓
revalidatePath()
   ↓
UI aktualisiert
```

---

## Warum MongoDB + Mongoose?

MongoDB ist gut für Einsteiger, weil:

- keine Migrationen nötig
- flexible Struktur
- JSON-ähnliche Dokumente

Mongoose hilft mit:

- Schema-Definition
- Validierung
- TypeScript-Integration

---

## Beispiel Todo Dokument

```json
{
  "title": "Learn Next.js",
  "completed": false
}
```

---

## Fazit

Dieses Projekt zeigt einen modernen Fullstack-Workflow mit minimaler Komplexität.

- wie Daten persistiert werden
- wie Servercode in Next.js funktioniert
- wie UI und Datenbank verbunden werden
- wie Fullstack-Apps heute gebaut werden

Es ist der ideale Einstieg in:

- Next.js
- Datenbanken
- Serverlogik
- moderne React-Architektur

---

## Nächste Schritte

Mögliche Erweiterungen:

- Edit Todo
- Zod Validation
- Optimistic UI
- Authentication
- API Routes
- Deployment

---

## Helepers

### **CRUD**

- **C**reate (Erstellen): Deine Funktion `createTodo`.
- **R**ead (Lesen): Das passiert in deiner `TodoPage` durch `Todo.find()` oder das Filtern deiner Liste.
- **U**pdate (Aktualisieren): Deine Funktion `toggleTodo` (ändert den Status).
- **D**elete (Löschen): Deine Funktion `deleteTodo`.

Hier ist eine Zusammenfassung, wie die Dateien in deiner Struktur zusammenarbeiten:

### Die vollständige CRUD-Logik

| Aktion     | Server Action | Datenbank-Befehl      | Zweck                                         |
| ---------- | ------------- | --------------------- | --------------------------------------------- |
| **Create** | `createTodo`  | `Todo.create()`       | Speichert eine neue Aufgabe.                  |
| **Read**   | (in der Page) | `Todo.find()`         | Lädt alle Aufgaben für die Anzeige.           |
| **Update** | `toggleTodo`  | `todo.save()`         | Schaltet `completed` zwischen wahr/falsch um. |
| **Delete** | `deleteTodo`  | `findByIdAndDelete()` | Entfernt die Aufgabe endgültig.               |

---

### Helpers

- [Server Funktionen](./docs/server_funktionen.md)
- [Formulare erstellen](./docs/formulare_erstellen.md)

### Links

- [Creating Server Functions - Form](https://nextjs.org/docs/app/getting-started/updating-data)
