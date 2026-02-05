# Next.js Tag 4: Client Components & High-Speed Streaming mit `use()`

Heute lernen wir, wie wir Daten vom Server an den Client **streamen**. Das erlaubt uns, blitzschnelle Server-Daten mit der vollen Interaktivität von React (Buttons, Suche, Likes) zu kombinieren.

**Das Problem:** Bisher mussten wir warten, bis alle Daten geladen waren, bevor die Seite angezeigt wurde.
**Die Lösung:** Wir schicken das Grundgerüst sofort und "streamen" die Daten nach.

### Lernziele für heute

- **Der `use client`-Grenze:** Wann wechseln wir vom Server zum Client?
- **Streaming mit `use()`:** Ein Promise (Versprechen) vom Server an den Client übergeben.
- **Suspense:** Lade-Animationen punktgenau dort anzeigen, wo noch Daten fehlen.

---

## 📂 Die Architektur (Das Dashboard-Prinzip)

Next.js ist standardmäßig **"Server First"**. Wir wechseln nur dann zum Client, wenn wir echte Interaktivität benötigen.

- Wir trennen die **Datenbeschaffung** (Server) von der **Interaktion** (Client).

- **Server Components (Default):** Gut für SEO, Sicherheit (API-Keys bleiben geheim) und Performance (kein JavaScript-Ballast für den Browser).

- **Client Components ('use client'):** Notwendig für Hooks (useState, useEffect), Event-Listener (Klicks) und Browser-APIs.

- **`page.tsx` (Server):** Der "Manager". Er beauftragt die Daten-Abfrage, wartet aber nicht auf das Ergebnis.
- **`InteractiveList.tsx` (Client):** Der "Arbeiter". Er nimmt das Daten-Paket entgegen, filtert es und reagiert auf Klicks.

---

## 1. Das "Versprechen" vorbereiten (`app/comments/page.tsx`)

In der Server-Komponente rufen wir die Daten ab, aber wir nutzen **kein** `await`. Wir übergeben das "ungeöffnete Paket" (Promise).

**Beispeiel**

```tsx
import { getJsonPosts } from "@/lib/api/comment";
import InteractiveList from "@/components/InteractiveList";
import { Suspense } from "react";

export default function CommentPage() {
  // Wir starten den Fetch, warten aber NICHT (kein await).
  const commentsPromise = getCommentsData();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard: Comments & Interaktion
      </h1>

      {/* 
       ### Suspense fängt die Wartezeit auf
        */}
      <Suspense
        fallback={
          <div className="h-20 w-full bg-gray-200 animate-pulse rounded-lg" />
        }
      >
        {/* 
        ### Wir reichen das Promise als Prop weiter 
        ### InteractiveList  ist nur ein Platzhalte zum Studiumzweck
        */}
        <InteractiveList commentsPromise={commentsPromise} />
      </Suspense>
    </main>
  );
}
```

---

## 2. Daten-Streaming mit `use()` (`components/InteractiveList.tsx`)

Hier kommt die Magie. Die Client-Komponente nutzt den `use`-Hook, um die Daten aus dem Promise zu extrahieren.

Früher mussten wir uns entscheiden: Entweder alles auf dem Server laden (langsam beim ersten Aufruf) oder alles auf dem Client laden (schlecht für SEO).

- Dieser Code nutzt eines der modernsten Features von React (eingeführt mit React 18/19), um Daten in einer Client-Komponente zu handhaben.

#### **2.1 Das Promise**

Die Komponente bekommt kein fertiges Array von Posts, sondern ein Promise (ein Versprechen auf Daten).

- Das neue Muster: Wir starten den Datenabruf (Promise) auf dem Server, rendern aber sofort die Seite. Das Promise wird an die Client-Komponente übergeben.

- **Warum?** In Next.js (App Router) werden Daten oft auf dem Server abgerufen. Anstatt zu warten, bis alle Daten da sind (was die Seite langsam machen würde), "streamt" der Server das Promise an die Client-Komponente.

#### 2.2 Die `use()` Hook

Diese neue React-Funktion erlaubt es Client-Komponenten, ein Promise direkt im Render-Prozess "aufzulösen".

`const allPosts = use(postsPromise)`; Das ist der magische Teil. Die `use()`-Funktion ist ein spezieller React Hook, der:

- **Das Promise entpackt:** Er pausiert die Ausführung der Komponente, bis die Daten da sind.

#### 2.3. Suspense & Skeleton Loader

Da wir Daten streamen, während die Seite bereits sichtbar ist, brauchen wir Platzhalter.

- **Suspense integriert:** Während `use()` wartet, zeigt Next.js automatisch die `loading.tsx` Datei (oder einen `<Suspense-Fallback)>` an, die du im selben Ordner hast. Du musst also kein `if (loading) return` ... mehr manuell schreiben.
  - **`<Suspense>`:** Diese Komponente umschließt den Teil der Seite, der noch auf Daten wartet.
  - **Fallback:** Hier definierst du, was angezeigt wird (z.B. ein Lade-Spinner oder eine graue "Skelett"-Vorschau der Karten), bis die echten Daten "eingeströmt" sind.

**Beispiel**

```tsx
"use client";
import { use, useState } from "react";

import { Comment } from "@/lib /types/comment";

export type InteraktivListProps = {
  commentsPromise: Promise<Comment[]>;
  title: string;
};
export default function InteraktivList({
  commentsPromise,
  title,
}: InteraktivListProps) {
  //"use client";

  // use() entpackt das Promise automatisch.
  // Solange die Daten laden, springt React zurück zum 'Suspense fallback'.
  const allPosts = use(commentsPromise);

  const [search, setSearch] = useState("");
  const [likedIds, setLikedIds] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const filteredComments = allPosts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

```

### **Der Workflow im Überblick**

| Schritt             | Aktion                                                                                   | Ort              |
| ------------------- | ---------------------------------------------------------------------------------------- | ---------------- |
| **1. Fetch**        | Wir starten `getUsers()` ohne `await`.                                                   | Server (Page)    |
| **2. Pass**         | Wir übergeben das Promise als Prop an die Liste.                                         | Server -> Client |
| **3. Stream**       | Die Seite lädt sofort; der Server "streamt" das Ergebnis nach.                           | Netzwerk         |
| **4. Resolve**      | `use(usersPromise)` wandelt das Promise in Daten um.                                     | Client (List)    |
| **`Suspense`**      | Der "Warteraum". Er zeigt den `fallback` (das Skeleton), solange die Daten noch fließen. |
| **`fallback`**      | Die optische Überbrückung (Lade-Animation).                                              |
| **`YourComponent`** | Die Client-Komponente, die den `use()` Hook nutzt, um das Promise zu meiden.             |

### Zusammenfassung

#### Ohne Suspense

```css
 Page wartet auf Daten
→ dann rendern

```

#### Mit Suspence

```css
Daten werden sofort gerendert
→ datan kann man in Grid anzeigen

```

## Referez

- [Client verwenden](https://nextjs.org/docs/app/api-reference/directives/use-client)
- [Server- und Clientkomponenten](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Lucide React](https://lucide.dev/guide/packages/lucide-react) -[Dashboard design: bewährte Verfahren und Beispiele](https://www.justinmind.com/de/ui-design/dashboard-gestaltung-beste-praktiken-ux)

## Aufgabe

- [2602024-nextjs-server-client-Interaktiv](https://classroom.github.com/a/dj8xj5Wk)
