## 1. 📄 Next.js File-System Cheat Sheet (App Router)

**In Next.js** bestimmt der Name der Datei ihre Funktion. Alle diese Dateien müssen im Ordner `src/app/` liegen.

### 1.1 Die Kern-Dateien

| Datei               | Funktion              | Beschreibung                                                                                                                |
| ------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **`page.tsx`**      | **Der Inhalt**        | Die einzige Datei, die direkt als Webseite (URL) aufrufbar ist. Ohne `page.tsx` gibt es keine Route.                        |
| **`layout.tsx`**    | **Das Gerüst**        | Umhüllt alle Unterseiten eines Ordners. Ideal für Navbar und Footer. Verhindert unnötiges Neuladen (State bleibt erhalten). |
| **`loading.tsx`**   | **Die Warteschleife** | Wird automatisch angezeigt, während Daten geladen werden. Nutzt intern React Suspense.                                      |
| **`error.tsx`**     | **Die Rettung**       | Eine "Feuerwehr"-Komponente, die angezeigt wird, wenn im Code darunter etwas abstürzt. Muss eine `Client Component` sein.   |
| **`not-found.tsx`** | **404-Seite**         | Wird angezeigt, wenn eine Route nicht existiert oder `notFound()` aufgerufen wird.                                          |

### 1.2 Wichtige Merksätze

- **Ordner = URL:** Ein Ordner namens dashboard erzeugt die URL `/dashboard`.

- **Datei = Funktion:** Nur Dateien mit den oben genannten Namen haben eine spezielle Bedeutung für Next.js. Eine Datei namens `test.tsx` im app-Ordner wird nicht als Route erkannt.

- **Server by Default:** Alle Dateien im app-Ordner sind standardmäßig Server Components. Willst du `useState` oder `useEffect` nutzen, schreibe `"use client"`; ganz oben in die erste Zeile der Datei.

**Beispiel: Der `"user client"` switch**

```tsx
"use client"; // Notwendig für Interaktivität!
import { useState } from "react";

export default Counter = () => {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}> + </button>;
};
```

## 2. Script verstehen

Die Skripte beziehen sich auf die verschiedenen Phasen der Anwendungsentwicklung:

```json
{
  "scripts": {
    "dev": "next dev", // (1)
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "lint:fix": "eslint --fix"
  }
}
```

1. **`next dev`:** Startet den Entwicklungsserver mit Turbopack (Standard-Bundler).
2. **`next build`:** Erstellt die Anwendung für den Produktiveinsatz.
3. **`next start`:** Startet den Produktionsserver.
4. **`eslint`**: Führt ESLint aus.

### 3. Dateien verstehen

**Directories**

1. `public`
2. `app`
   - `layout.tsx`, definiert das das Stammlayout Layout für die Route und ihre Unterrouten und der Name darf nicht geändert werden, **_(Muss vorhandne sein)_**
   - `page.tsx`, definiert den Inhalt der Seite Name darf nicht geändert werden, **_(Muss vorhandne sein)_**
   - `globals.css` #####

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
