# Next.js Tag 3: Server Site Rendering (SSR) & Server-first Data Fetching

_Vom Client-Denken zum modernen Server-Web_

In diesem Modul verlassen wir die Welt der statischen „Visitenkarten-Websites“ und arbeiten mit **echten, dynamischen Daten**.

Ihr lernt, wie **Next.js (App Router)** Daten **direkt auf dem Server** lädt, rendert und optimiert an den Browser ausliefert – **ohne `useEffect`**, ohne unnötigen Client-Code.

> Ziel: Weniger JavaScript im Browser, bessere Performance, saubere Architektur.

---

## 🎯 Lernziele

Nach dieser Einheit kannst du:

- Daten **serverseitig** laden, ohne `useEffect`
- verstehen, **wann und warum** SSR sinnvoll ist
- Seiten als **async Server Components** schreiben
- Logik sauber in `lib/` auslagern
- Ladezustände professionell mit `loading.tsx` umsetzen
- bewusst entscheiden: **Server oder Client?**

## 1. Einstieg: Warum Server-Side Rendering?

**Wiederholung (React-Welt):**

- Daten kommen oft über `useEffect`
- Seite rendert zuerst leer
- SEO-Probleme
- Mehr JavaScript im Browser

**Problemfrage:**

> „Warum sollte der Browser Daten laden, die der Server bereits kennt?“

**Next.js-Antwort:**
👉 _Lade Daten dort, wo sie entstehen: auf dem Server._

---

## 2. Server-Side Fetching – das neue Standard-Denken

### Kerngedanke

- Daten werden **direkt auf dem Server** geladen
- Kein `useEffect`
- Kein Client-State nötig
- HTML kommt **fertig gerendert** im Browser an

### Vorteile

- ✅ schneller First Paint
- ✅ SEO-freundlich
- ✅ sicher (API-Keys bleiben serverseitig)
- ✅ weniger JavaScript im Client

> **Merksatz:**
> _Server zuerst denken – Client nur, wenn Interaktion nötig ist._

---

## 3. Async Page Pattern

In Next.js (App Router) ist jede Page:

- standardmäßig eine **Server Component**
- darf eine **`async function`** sein

```tsx
export default async function Page() {
  const data = await get();
return(
...
);
 }

```

### Prinzip

- Daten mit `await fetch()` oder DB-Zugriff laden
- JSX direkt mit echten Daten rendern
- Kein zusätzlicher Daten-Lifecycle nötig

> Die Page ist gleichzeitig:
>
> - Controller
> - Renderer
> - Server-Logik-Eintrittspunkt

**Beispiel:** für die API-Post: `https://jsonplaceholder.typicode.com`

```tsx
export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const BASE_URL: string = "https://jsonplaceholder.typicode.com/posts";

export const getPostData = async (): Promise<Post[]> => {
  const res = await fetch(BASE_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Fehler beiem Laden der API-Post");
  /*
  //## ausführlich 
  const data = await res.json();
    return data; */
  // ## Kurz
  return res.json();
};
```

---

## 4. Projektstruktur & Architektur

### Saubere Ordnerstruktur (Best Practice)

```bash
root/
├── app/                  # Routing & Layouts
│   └── post/
│       ├── page.tsx      # Die Seite, die die Daten anzeigt
│       └── loading.tsx   # Automatischer Ladezustand (Skeleton)
│       └── error.tsx     # Automatischer Error
├── components/           # Wiederverwendbare UI-Elemente
│   └── PostCard.tsx      # Die "Visitenkarte" für einen einzelnen Post
└── lib/                  # Logik-Zentrale
        ├─ api/           # Hier wohnen alle API-Funktionen (Fetch)
        │   ├─ posts.ts.  # API Post
        │   ├─ todos.ts
        │   ├─ comments.ts
        │   └─ fetcher.ts
        └─ types/        # Hier kommt die ganze Typisierung von
            ├─ post.ts
            ├─ todo.ts
            └─ comment.ts


```

### Trennung der Verantwortlichkeiten

| Ordner        | Verantwortung                        |
| ------------- | ------------------------------------ |
| `app/`        | Routen & Pages (Wo bin ich?)         |
| `components/` | UI & Darstellung (Wie sieht es aus?) |
| `lib/`        | Daten & Logik (Woher kommen sie?)    |

👉 Dieses Prinzip nennt man **Separation of Concerns**.

**Vorteile:**

- Pages bleiben übersichtlich
- Logik ist wiederverwendbar
- Code ist testbar und wartbar

---

## 5.Zentrale Datenlogik für kleine Projekte (`lib/api.ts`)

In `lib/api.ts` definieren wir:

- **Datenquelle** (Fake API, später Datenbank)
- **Datenform** mit TypeScript

### Warum ist das wichtig?

- `Promise<Post[]>` beschreibt exakt die Rückgabe
- TypeScript erkennt Fehler sofort
- Autocomplete funktioniert zuverlässig

> **Nicht vergessen Regel:**
> Pages dürfen Daten **nutzen**, aber nicht wissen, **woher** sie kommen.

---

## 6. Streaming & User Experience (`loading.tsx`)

Next.js rendert Seiten **streaming-basiert**.

Wenn Daten noch geladen werden:

- Next.js zeigt automatisch `loading.tsx`
- die Seite blockiert nicht komplett

### **Ordnerstruktur**

```bash
app/
 └─ posts/
    ├─ page.tsx
    └─ loading.tsx
    └─ error.tsx

```

👉 loading.tsx wird automatisch angezeigt, solange `page.tsx` noch Daten lädt.

### Vorteil für Nutzer (UX)

- sofortige visuelle Rückmeldung
- kein leerer Bildschirm
- fühlt sich schnell und professionell an

👉 Skeletons oder Spinner ersetzen klassische „Loading-States“ aus React.

---

## 7. Daten anzeigen: Beispiel Page

### `/app/todos/page.tsx`

- ist eine **Server Component**
- kann direkt `async` sein
- rendert sofort mit echten Daten

**Wichtiges Verständnis:**

- Kein `useEffect`
- Kein `useState`
- Kein Client-Code nötig

---

## Zusammenfassung

- Next.js denkt **Server-First**
- Server Components sind der Standard
- Daten gehören in `lib/`, nicht in Pages
- Client Components nur bei Interaktion
- Weniger JS = bessere Performance

## Referenz

1.  [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)

## Aufgabe

- [260203-nextjs-server-site-rendering](https://classroom.github.com/a/vJ7n5Hi8)
