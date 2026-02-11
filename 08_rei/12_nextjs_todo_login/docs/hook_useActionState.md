### Der Hook `useActionState` für Formulare

`useActionState` ist ein React-Hook, der speziell dafür entwickelt wurde, den Zustand von **Server Actions** in Next.js (und React) einfach zu verwalten.

Einfach gesagt: Er ist das Bindeglied zwischen deinem Formular im Browser und deiner Logik auf dem Server.

### Was genau macht der Hook?

Früher musstest du manuell `useState` verwenden, um Fehlermeldungen oder Ladezustände während eines Formular-Absendens zu speichern. `useActionState` automatisiert das. Er gibt dir drei Dinge zurück:

1. **`state`**: Das Ergebnis deiner Server Action (z.B. eine Erfolgsmeldung oder ein Fehler-Objekt).
2. **`formAction`**: Eine spezielle Funktion, die du dem `<form action={...}>` Attribut übergibst.
3. **`isPending`**: Ein Boolean, der automatisch `true` ist, während die Server Action läuft.

---

### Die Funktionsweise im Überblick

| Feature                       | Beschreibung                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| **Progressive Enhancement**   | Das Formular funktioniert (in vielen Fällen) sogar, bevor das JavaScript der Seite geladen ist. |
| **Automatischer Ladezustand** | Du brauchst kein extra `isLoading`-State mehr; `isPending` übernimmt das.                       |
| **Zustands-Synchronisation**  | Der `state` wird direkt vom Server zurückgegeben und in die Komponente injiziert.               |

---

### Ein minimalistisches Beispiel

Hier siehst du, wie die Kommunikation zwischen Client und Server abläuft:

**1. Die Server Action (`actions.ts`):**

```ts
"use server";

export async function submitForm(prevState: any, formData: FormData) {
  const name = formData.get("name");

  if (!name) return { error: "Name fehlt!" }; // Rückgabe landet im 'state'

  // Logik (z.B. DB-Eintrag)
  return { success: "Hallo " + name };
}
```

**2. Die Komponente (`Form.tsx`):**

```tsx
"use client";
import { useActionState } from "react";
import { submitForm } from "./actions";

export default function MyForm() {
  // ### 1. Hook initialisieren (Action, Startwert)
  const [state, formAction, isPending] = useActionState(submitForm, null);

  return (
    <form action={formAction}>
      <input name="name" type="text" />

      {/* ### 2. Ladezustand nutzen */}
      <button disabled={isPending}>
        {isPending ? "Sende..." : "Abschicken"}
      </button>

      {/* ### 3. Rückgabewert vom Server anzeigen */}
      {state?.error && <p className="text-red-500">{state.error}</p>}
      {state?.success && <p className="text-green-500">{state.success}</p>}
    </form>
  );
}
```

---

### Warum sollte man ihn benutzen?

Ohne `useActionState` müsstest du das Formular mit einem `onSubmit`-Handler abfangen, `e.preventDefault()` aufrufen, einen `fetch`-Request schreiben, den Fehler manuell in einen State setzen und den Ladezustand selbst umschalten.

**Mit `useActionState` übernimmt React das komplette "Orchester" der asynchronen Kommunikation für dich.**

> **Hinweis:** In älteren Next.js Versionen (vor Version 15) hieß dieser Hook oft `useFormState`. `useActionState` ist der neue, standardisierte Name in React 19.

### Kann mn in React verwenden?

Ja, absolut! Tatsächlich ist `useActionState` ein **nativer React-Hook**, der mit **React 19** eingeführt wurde.

Obwohl er in der Next.js-Community extrem populär ist (weil er perfekt mit Server Actions harmoniert), gehört er zum Standard-Funktionsumfang von React. Du kannst ihn in jedem React-Projekt verwenden, sofern du die entsprechende Version nutzt.

Hier ist der Clou:

### 1. Verwendung außerhalb von Next.js (z. B. Vite)

Wenn du kein Next.js nutzt, sondern ein reines React-Frontend mit einem separaten Backend (z. B. Express), kannst du den Hook trotzdem verwenden, um asynchrone Funktionen zu handhaben.

```tsx
import { useActionState } from "react";

async function updateUsername(prevState, formData) {
  const newName = formData.get("username");
  // Hier würde ein normaler fetch-Request stehen
  const response = await fetch("/api/update-name", {
    method: "POST",
    body: JSON.stringify({ name: newName }),
  });

  const result = await response.json();
  return result; // Das wird der neue 'state'
}

function Profile() {
  const [state, formAction, isPending] = useActionState(updateUsername, {
    name: "Gast",
  });

  return (
    <form action={formAction}>
      <input name="username" />
      <button disabled={isPending}>Speichern</button>
      {state.error && <p>{state.error}</p>}
    </form>
  );
}
```

### 2. Der Zusammenhang zwischen React und Next.js

In der Entwicklung von React und Next.js gab es eine kleine Namensänderung, die oft für Verwirrung sorgt:

| Version / Framework        | Name des Hooks                             |
| -------------------------- | ------------------------------------------ |
| **Next.js 13/14 (früher)** | `useFormState` (aus dem Paket `react-dom`) |
| **React 19 & Next.js 15**  | `useActionState` (aus dem Paket `react`)   |

### 3. Warum React diesen Hook eingeführt hat

React bewegt sich weg von manuellem Event-Handling (`onSubmit`, `e.preventDefault()`) hin zu einer **"Action-basierten"** Architektur. Das Ziel ist:

- **Weniger Boilerplate:** Du musst nicht mehr für jedes Formular drei `useState`-Variablen (data, error, loading) anlegen.
- **Stabilität:** Da der Hook direkt in React integriert ist, optimiert React das Rendering während des Ladens (`isPending`) automatisch.

### Zusammenfassend:

Du kannst ihn in **jedem modernen React-Projekt** verwenden. Er ist nicht an Next.js gebunden, aber Next.js macht ihn besonders mächtig, weil die `formAction` dort direkt auf dem Server ausgeführt werden kann, ohne dass du manuell `fetch` schreiben musst.

### Links

- [Learn React Hooks: useActionState - Simply Explained!- Video](https://www.youtube.com/watch?v=NVddtG6syJg)
- [useActionState Explained! The Ultimate Guide for React 19 & Next.js 15](https://www.youtube.com/watch?v=j4B2Nfo0xQs)
- [useActionState](https://react.dev/reference/react/useActionState)
- [useActionState in React: A practical guide with examples](https://blog.logrocket.com/react-useactionstate/)
- [Enhancing Form Handling in React 19: A Look at useTransition,...](https://medium.com/@ignatovich.dm/enhancing-form-handling-in-react-19-a-look-at-action-useformstate-and-useformstatus-a5ee68d6bf93)

---

<div align="center">
  <a href="../README.md">⬅️ Go home 🏠</a>
</div>

---
