# 🚀 Next.js Tag 5: Dynamische Routen & Segmente

In React (Single Page Apps) nutzen wir oft den `react-router-dom` und definieren Pfade wie:

- `<Route path="/post/:id" />` oder
- `{ path: "post/:id", element: <PostDetail /> }`.

In **Next.js** ist das Routing **dateibasiert**: Die Ordnerstruktur in `app/` bestimmt die URL.

## Lernziele für heute

- **Effizienz:** Lerne, wie du **eine einzige Vorlage** nutzt, um unendlich viele Inhaltsseiten (z. B. 10.000 Produkte oder Blogposts) zu generieren.

- **Flexibilität:** Verstehe, wie man **IDs** oder **Slugs** aus der URL ausliest, um spezifische Daten zu laden.
- **Performance:** Nutze `generateStaticParams`, um dynamische Inhalte so schnell wie statische Seiten zu machen.

---

## 1. Dynamic Segments (Grundlagen)

### 1.1 Was sind Dynamic Segments?

Wenn die genaue **URL** (z. B. eine **ID** oder ein **Name**) vorher nicht feststeht, nutzen wir Platzhalter. Ein **Dynamic Segment** wird erstellt, indem ein **Ordnername** in eckige Klammern gesetzt wird: `[folderName]`.

- **Beispiel:**
  - `app/user/[id]/page.tsx` ➡️ Erreichbar unter `/user/1`, `/user/abc`.
  - `app/post/[id]/page.tsx` ➡️ `/post/1`, `/post/abc`
  - `app/book/[isbn]/page.tsx` ➡️ `/book/978-3-16`
  - `app/user/[userId]/page.tsx` ➡️ `/user/100`
  - `app/tour/[city]/page.tsx` ➡️ `/tour/berlin`

**Wobei:**

- Struktur: `app/user/[id]/page.tsx`
- Die URL im Browser: `localhost:3000/user/42`
- Next.js erkennt: `id = 42`

### 1.2 Die `params` Prop

Seit Next.js 15 ist `params` ein **Promise**. Wir müssen es mit `await` auspacken.

```tsx
// #### 1. Möglichkeit
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <div>Post ID: {id}</div>;
}
// #### (Empfohlen)
// #### 2. Möglichkeit
type IdParamsProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: IdParamsProps) {
  const { id } = await params;

  return <div>ID: {id}</div>;
}
```

## 2. Praxis: Tour-Detailseite mit Lokalen Daten

Wenn die Daten nicht von einer **API**, sondern aus einer lokalen Datei (z. B. `data.ts`) kommen, nutzen wir die Array-Methode `.find()`.

### 2.1 Implementierung unter `app/tour/[city]/page.tsx`

```tsx
import { tours } from "@/data/tourss"; // Dein lokales Array
import { notFound } from "next/navigation";

type IdParamsCity = {
  params: Promise<{ city: string }>;
};

export default async function UserDetail({ params }: IdParamscity) {
  const { city } = await params;

  // Suche im lokalen Array (Wichtig: String-Vergleich!)
  const currentCity = tours.find((tour) => tour.city === city);

  if (!currentCity) notFound(); // Zeigt die 404-Seite

  return (
    <article className="p-10 border rounded-xl shadow-sm">
      <h1 className="text-3xl font-bold">{currentCity.title}</h1>
      <p>{currentCity.description}</p>
    </article>
  );
}
```

---

## 3. Dynamic Rendering (On-Demand)

Wenn du `generateStaticParams` **weglässt**, nutzt Next.js automatisch **Dynamic Rendering**.

- **Was passiert?** Die Seite wird erst in dem Moment gebaut, in dem ein Nutzer die URL aufruft.
- **Wann nutzen?** \* Wenn Daten sich minütlich ändern.
- Wenn die Seite personalisierte Infos (z. B. `User-Profil`) enthält.
- Wenn es zu viele Seiten gibt, um sie alle vorab zu generieren.

* **Wichtig:** Da die Seite "live" generiert wird, sieht der Nutzer eine kurze Verzögerung. Hier hilft eine `loading.tsx` Datei für eine bessere UX.

### 3.1 Die Implementierung (Dynamic Rendering)

In diesem Beispiel wird die Seite bei jedem Aufruf "live" gerendert. Es findet keine Vorab-Generierung statt.

```tsx
// app/user/[id]/page.tsx
import { getUsers, getUserById } from "@/lib/api"; // Deine API-Funktionen

type IdParamsUser = {
  params: Promise<{ id: string }>;
};

export default async function UserDetail({ params }: IdParamsUser) {
  // ### 1. URL-Parameter auspacken (Next.js 15 Standard)
  const { id } = await params;

  // ### 2. Dynamic Rendering: Wir holen die Daten "live" bei jedem Request
  // ### 2.1 (Variante A:) Aus der ganzen Liste suchen (eher für kleine lokale Daten)
  // #### - const users: UserType[] = await getUsers();
  // #### - const currentuser = users.find((user) => user.id === Number(id));

  // ### 2.2 (Variante B:) Gezielt nur einen User laden (Best Practice für APIs/Datenbanken)
  const currentuser = await getUserById(id);

  // ### 3. Sicherheits-Check
  if (!currentuser) notFound();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">{currentuser.name}</h1>
      <p className="text-slate-600">{currentuser.email}</p>
    </main>
  );
}
```

### 3.2 Nachteile bei der Anwendung:

1. **Performance & Traffic:** Wenn du 1.000 User in der Datenbank hast, lädt `getUsers()` alle 1.000 Objekte in den Arbeitsspeicher des Servers, nur um eines anzuzeigen. `getUserById(id)` lädt nur **ein** Objekt. Das spart massiv Bandbreite.
2. **Server-Entlastung:** Datenbanken sind darauf optimiert, ein Element per ID extrem schnell zu finden (Indexing). Es ist viel effizienter, die Datenbank suchen zu lassen, als ein riesiges Array in JavaScript zu durchlaufen.
3. **Sicherheit:** Manchmal enthalten Listen-Ansichten (`getUsers`) nur Basis-Infos (Name, ID). Die Detail-Ansicht (`getUserById`) liefert hingegen oft sensible oder tiefere Daten (Adresse, Telefonnummer), die in der großen Liste gar nicht enthalten sein sollten.

---

## 4. Performance-Turbo: `generateStaticParams`

Mit `generateStaticParams` wechseln wir vom **„Live-Laden“** zum **„Vor-Ab-Laden“**. Next.js erstellt bereits beim **Build-Vorgang** fertige HTML-Dateien für alle User.

Diese **Funktion** ist das „**Gehirn“** hinter der extremen Geschwindigkeit von Next.js. **Sie sorgt dafür**, dass deine **dynamischen Seiten zu statischen Seiten** werden.

### 💡 Das Konzept

Anstatt erst beim Seitenaufruf nach dem User zu suchen, weiß der Server bereits vorher, welche Seiten existieren.

### ✅ Deine Vorteile

- **Extremer Speed:** Die Seite lädt sofort, da kein Suchen im Array/DB mehr nötig ist.
- **SEO-Power:** Suchmaschinen erhalten sofort das fertige HTML.
- **Fehlerschutz:** Next.js erkennt sofort ungültige IDs.

### 🛠 Die 3 goldenen Regeln

1. **Strings:** URLs brauchen immer Strings. Nutze `String(user.id)`.
2. **Masse mit Maß:** Bei sehr vielen Daten (z. B. 10.000 User) nur die wichtigsten mit `.slice(0, 100)` vor-generieren.
3. **Ordner-Match:** Der Key im Rückgabe-Objekt (`id`) muss exakt wie der Ordner (`[id]`) heißen.

```tsx
// Diese Funktion in die page.tsx einfügen:
export async function generateStaticParams() {
  const users = await getUsers();
  // Wir mappen über die lokalen Daten
  return users.slice(0, 5).map((user) => ({
    id: String(user.id),
  }));
}
```

---

### Die ultimative Next.js & TypeScript Vergleichstabelle

| Thema                         | Methode / Konzept           | Wann verwenden?                                         | Hauptvorteil                                              |
| ----------------------------- | --------------------------- | ------------------------------------------------------- | --------------------------------------------------------- |
| **Typisierung**               | `type User = { ... }`       | Immer, wenn du mit Objekten arbeitest.                  | Verhindert Fehler beim Zugriff auf Daten (IntelliSense).  |
| **Datenabfrage (Spezifisch)** | `getUserById(id)`           | In der Detailansicht (`/user/[id]`).                    | **Effizienz:** Lädt nur das, was wirklich gebraucht wird. |
| **Datenabfrage (Liste)**      | `getUsers()`                | In Übersichtsseiten (`/user`).                          | Holt alle Basisdaten für eine Liste.                      |
| **Lokale Suche**              | `users.find()`              | Wenn die Daten in einer lokalen Datei liegen.           | Einfach umzusetzen ohne API-Request.                      |
| **Dynamic Rendering**         | Ohne `generateStaticParams` | Bei personalisierten oder sich ständig ändernden Daten. | **Aktualität:** Daten sind bei jedem Klick brandneu.      |
| **Static Generation**         | Mit `generateStaticParams`  | Für Inhalte, die feststehen (z. B. Touren, Blogs).      | **Speed:** Seite lädt sofort (0ms Rechenzeit).            |
| **Fehlerbehandlung**          | `if (!user) notFound()`     | Immer bei dynamischen IDs.                              | Verhindert Abstürze und zeigt saubere 404-Seiten.         |
| **Parameter-Zugriff**         | `await params` (v15)        | In jeder dynamischen Seite (`[id]`).                    | Ermöglicht Zugriff auf die Variable in der URL.           |

---

---

## 6. Helpers

- Warum wir `parseInt(id)` beim Vergleichen brauchen? (URL-Params sind immer Strings), [Mehr darüber lesen](./docs/id_interger_string.md)

- Globale Typ erstellen,[Mehr darüber lesen](./docs/global_daten_typen.md)

- Cheat Sheet, [kleine Cheat Sheet](./docs/cheat-sheet.md)

### 6.1 Links von Next.js zum Thema Dinamische Segment

- [Mit Cache-Komponenten](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes#with-cache-components)
- [OhnegenerateStaticParams](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes#without-generatestaticparams)
- [MitgenerateStaticParams](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes#with-generatestaticparams)

### 6.2 Weiterführende Links

- [Dynamic Route Segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)
- [Next.js Docs: Dynamic Routes](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)
- [Next.js Docs: generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)

### 6.3 Weitereführende Videos

- [Beherrschen Sie Next.js generateStaticParams](https://www.youtube.com/watch?v=lgyj-cV9NjA)

### Aufgabe

- [260209-nextjs-dinamic-routing](https://classroom.github.com/a/2tQ-Milx)
