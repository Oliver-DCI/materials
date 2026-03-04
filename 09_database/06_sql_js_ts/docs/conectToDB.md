## Guide: Next.js mit PostgreSQL verbinden

### Schritt 1: Umgebungsvariablen konfigurieren

Erstelle im Hauptverzeichnis deines Next.js-Projekts eine Datei namens `.env.local`. Hier speichern wir die Zugangsdaten sicher ab.

**Inhalt der `.env.local`:**

```bash
# Schema: postgresql://NUTZER:PASSWORT@HOST:PORT/DATENBANKNAME
DATABASE_URL="postgresql://antonio:meinpasswort@localhost:5432/cool"

```

- **`localhost:5432`**: Dies ist die Adresse deines lokalen Datenbank-Servers. `5432` ist der Standard-Port für PostgreSQL.
- **`cool`**: Das ist der Name deiner Datenbank. Du kannst ihn frei wählen (z. B. `todo_db` oder `cool`), er muss aber exakt mit dem Namen in Schritt 2 übereinstimmen.

---

### Schritt 2: Datenbank manuell in PostgreSQL erstellen

Aus Sicherheitsgründen und architektonischen Standards erstellt Next.js (oder der Datenbank-Treiber) keine neuen Datenbanken selbstständig. Du musst den "Container" einmalig manuell anlegen.

1. **Terminal öffnen** und mit dem Postgres-Admin verbinden:

```bash
psql postgres

```

2. **Datenbank erstellen** (Wichtig: Den Namen aus der `.env.local` nutzen):

```sql
CREATE DATABASE cool;

```

3. **Verbindung prüfen**: Mit `\l` kannst du prüfen, ob deine Datenbank in der Liste erscheint. Mit `\q` verlässt du psql wieder.

---

### Schritt 3: Tabellen-Schema initialisieren (Das "Haus" bauen)

Jetzt, wo die Datenbank existiert, fehlen noch die Tabellen (z. B. für deine Todos). In Next.js nutzt du dafür eine Funktion wie `initDB`.

**Code-Beispiel (`src/lib/db.ts`):**

```typescript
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

---

### Schritt 4: Die Verbindung im Code nutzen

Bevor du Daten speichern kannst, muss die Tabelle existieren. Ein sauberer Weg ist, `initDB()` beim ersten Start oder innerhalb deiner Datenbank-Logik aufzurufen.

**Wichtiger Ablauf:**

1. **Request:** User sendet ein neues Todo von der Next.js UI.
2. **Init:** Dein Code prüft (via `initDB`), ob die Tabelle `todo` existiert.
3. **Query:** Der `INSERT`-Befehl schreibt die Daten in die Tabelle.

---

### Zusammenfassung der Begriffe

| Begriff               | Erklärung                                                                       |
| --------------------- | ------------------------------------------------------------------------------- |
| **PostgreSQL Server** | Die Software, die im Hintergrund auf deinem PC läuft.                           |
| **Datenbank (DB)**    | Ein Container (z.B. `cool`), den du manuell erstellst.                          |
| **Tabelle**           | Die Struktur innerhalb der DB (z.B. `todo`), die Spalten wie `title` definiert. |
| **Relation**          | Ein anderer Begriff für "Tabelle" in Fehlermeldungen.                           |

**Tipp:** Wenn du Änderungen an der `.env.local` vornimmst, starte deinen Next.js Server mit `npm run dev` neu, damit die neuen Variablen geladen werden.

Gerne! Das ist ein super Weg, um zu verstehen, wie die Daten fließen. In Next.js (App Router) nutzen wir dafür **Server Actions**, um eine direkte Brücke vom Browser zur Datenbank zu bauen, ohne eine manuelle API-Route schreiben zu müssen.

Hier ist der Ablauf grafisch und als Code-Struktur:

### Der Datenfluss (Visualisierung)

1. **UI (Browser):** Der User tippt ein Todo ein und klickt "Absenden".
2. **Server Action:** Eine spezielle JavaScript-Funktion auf dem Server nimmt die Daten entgegen.
3. **Repository (DB-Logik):** Die Action ruft deine `createTodoDB`-Funktion auf.
4. **PostgreSQL:** Die Datenbank speichert die Zeile dauerhaft.
5. **Revalidation:** Die UI wird automatisch aktualisiert, damit das neue Todo sofort erscheint.

---

### Schritt-für-Schritt Implementierung

#### 1. Die Server Action (`src/lib/todo/actions.ts`)

Die Action läuft ausschließlich auf dem Server. Sie ist sicher, da der User den Code darin nie im Browser sieht.

```typescript
"use server"; // Wichtig! Markiert diese Datei als Server-Code
import { createTodoDB } from "./repository";
import { revalidatePath } from "next/cache";

export async function addTodoAction(formData: FormData) {
  const title = formData.get("title") as string;

  if (!title || title.trim() === "") return;

  // 1. In Datenbank speichern
  await createTodoDB(title);

  // 2. Next.js sagen: "Die Liste hat sich geändert, lade sie neu!"
  revalidatePath("/");
}
```

#### 2. Das Formular in der UI (`src/app/page.tsx`)

In Next.js verbindest du das Formular einfach über das `action`-Attribut mit deiner Funktion.

```tsx
import { addTodoAction } from "@/lib/todo/actions";
import { sql } from "@/lib/todo/client";

export default async function TodoPage() {
  // Alle Todos direkt vom Server auslesen
  const todos = await getTodos();

  return (
    <main>
      <h1>Meine Todos</h1>

      {/* FORMULAR => ACTION */}
      <form action={addTodoAction}>
        <input type="text" name="title" placeholder="Was steht an?" required />
        <button type="submit">Hinzufügen</button>
      </form>

      {/* DB => UI */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </main>
  );
}
```

---

### Was passiert hier genau?

1. **Direktverbindung:** Wenn du auf "Hinzufügen" klickst, sendet Next.js einen kleinen POST-Request an den Server, der direkt die `addTodoAction` ausführt.
2. **Kein `fetch` nötig:** Du musst kein `fetch('/api/todo')` mehr schreiben. Das erledigt Next.js im Hintergrund für dich.
3. **Progressive Enhancement:** Das Beste daran ist: Dieses Formular funktioniert sogar, wenn der User JavaScript im Browser deaktiviert hat, da es auf Standard-HTML-Formularen basiert.

### Zusammenfassung des Kreislaufs:

- **Input:** User gibt Text ein.
- **Verarbeitung:** `addTodoAction` validiert und ruft `createTodoDB` auf.
- **Speicherung:** `INSERT INTO todo...` landet in deiner Datenbank `cool`.
- **Update:** `revalidatePath('/')` löst den Refresh der Liste in der UI aus.
