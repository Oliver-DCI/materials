# Navigation mit React Router

Dieses Dokument erklärt die grundlegenden Konzepte von Routing und Navigation in einer **React-Anwendung** und zeigt, wie man **statische** und **dynamische** Routen (z. B. für eine Dog-API) korrekt implementiert.

---

## Kurzüberblick

- React Router ordnet URLs bestimmten Komponenten (Views) zu.
- In Single-Page-Applications (SPAs) ändert sich die URL, ohne dass die Seite komplett neu geladen wird.
- Dynamische Routen nutzen Platzhalter (`:param`) in Pfaden, um variable Inhalte zu bedienen (z. B. `/dog/husky`).

---

## Routentypen — Übersicht

|             Typ | Beispiel                             | Wann verwenden                                                             |
| --------------: | ------------------------------------ | -------------------------------------------------------------------------- |
|    **Statisch** | `/contacts`                          | Feste Seiten (z. B. About, Login).                                         |
| **Index-Route** | `{ index: true, element: <Home /> }` | Default-Element einer Parent-Route (z. B. `/`).                            |
|   **Dynamisch** | `/user/:id`                          | Detailseiten, Profile, Produkte — ein Route dynamisch für viele Entitäten. |
|    **Wildcard** | `*`                                  | Fallback / 404 Seite. Wird nur erreicht, wenn nichts anderes matched.      |

> **Wichtig:** Child-Routen in einer nested Konfiguration sollten **kein führendes `/`** haben (z. B. `path: "shop"` statt `path: "/shop"`).

---

## Navigation: Wie man navigiert

### 1) `<Link />`

- Ersetzt `<a>` in SPAs und verhindert Page-Reload.
- Kein automatischer „active“ Zustand.
- Gut für Content-Links und Buttons.

```tsx
<Link to="/shop">Zum Shop</Link>
```

### 2) `<NavLink />`

- Wie `<Link>`, liefert aber zusätzlich Informationen, ob der Link aktuell aktiv ist (`isActive`).
- Sehr nützlich für Header/Sidebar/Tab Navigation.

```tsx
<NavLink to="/shop" className={({ isActive }) => (isActive ? "font-bold" : "")}>
  Shop
</NavLink>
```

### 3) `useNavigate()` (programmgesteuerte Navigation)

- Für Redirects nach Aktionen (z. B. nach Login, Formularabsenden).

```tsx
const navigate = useNavigate();
navigate("/dashboard");
```

### 4) `<Navigate />` (deklarativ)

- Rendert eine Weiterleitung als Komponente (z. B. Schutz-Redirects).

```tsx
if (!user) return <Navigate to="/login" replace />;
```

---

## Hooks fürs Routing

- `useParams()` — liest dynamische Parameter aus der URL.
- `useNavigate()` — programmgesteuerte Navigation.
- `useLoaderData()` — Daten, die ein Route-Loader bereitstellt (bei Data Router API).

---

## 🔥 Dynamische Routen — Details & Best Practices

### Was ist eine dynamische Route?

Eine Route mit Platzhaltern, z. B. `/dog/:breed` oder `/shop/:id`. Für viele ähnliche Seiten (Produktseiten, Profilseiten) brauchst du nicht für jede Entity eine eigene Route.

### Zugriff auf Parameter:

```tsx
import { useParams } from "react-router-dom";

const Dog = () => {
  const { breed } = useParams<Params>();
  // breed ist string | undefined
  return <div>{breed ?? "keine Rasse angegeben"}</div>;
};
```

### Wichtige Hinweise

- Parameter sind strings; typisiere ggf. mit generics.
- Validiere Parameter (z. B. numeric id, vorhandene Ressource).
- Behandle `undefined` (Parameter kann fehlen, wenn Route falsch gesetzt ist).

---

## Zwei Wege, um Daten zu fetchen

### A) Klassisch: `useEffect` + `useParams` (einfach & didaktisch gut)

```tsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type ImageResp = { message: string; status: string };

const Dog = () => {
  const { breed } = useParams<{ breed?: string }>();
  
  useEffect(() => {
    if (!breed) return;

    const fetchDogImage = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://dog.ceo/api/breed/${breed}/images/random`
        );
        const data: ImageResp = await response.json();

        setImg(data.message);
      } catch (error) {
        setImg(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDogImage();
  }, [breed]);

  if (!breed) return <p>Keine Rasse angegeben</p>;
  if (loading) return <p>Lädt …</p>;
  if (!img) return <p>Kein Bild gefunden</p>;

  return (
    <img src={img} alt={`Ein ${breed}`} className="w-full max-w-sm rounded" />
  );
};
```

### B) Modern: Route Loader (Data Router API) — lädt **vor** dem Rendern

```tsx
// routes.tsx
{
  path: "breeds/:breed",
  element: <BreedDetail />,
  loader: async ({ params }) => {
    if (!params.breed) throw new Response("Breed missing", { status: 400 });
    const res = await fetch(`https://dog.ceo/api/breed/${params.breed}/images`);
    const data = await res.json();
    if (data.status !== "success") throw new Response("Not found", { status: 404 });
    return data.message as string[]; // useLoaderData() receives this
  }
}

// BreedDetail.tsx
import { useLoaderData } from "react-router-dom";
const BreedDetail: = () => {
  const images = useLoaderData() as string[];
  return <img src={images[0]} alt="..." />;
};
```

**Vorteil Loader:** kein Flicker, Router kann Fehler/Loading zentral behandeln.

---

## Beispiel: komplette Route-Konfiguration (createBrowserRouter)

```tsx
export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "breeds/:breed", element: <BreedDetail />, loader: breedLoader },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
```

---

## Beispielkomponenten (aufbereitet & kommentiert)

### Home.tsx (Suchformular + navigate)

```tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [breed, setBreed] = useState("");
  const navigate = useNavigate();

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = breed.trim().toLowerCase();
    if (!trimmed) return;
    navigate(`/dog/${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={handle} className="max-w-md mx-auto space-y-3">
      <input
        value={breed}
        onChange={(e) => setBreed(e.target.value)}
        placeholder="Rasse (z. B. husky)"
        className="w-full rounded border px-3 py-2"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Suchen
      </button>
    </form>
  );
}
```

## Weiterführende Links (offiziell)

- React Router Docs (Data APIs & createBrowserRouter): [https://reactrouter.com/en/main/start/overview](https://reactrouter.com/en/main/start/overview)
- Dog CEO API — Breed Endpoints: [https://dog.ceo/dog-api/documentation/breed](https://dog.ceo/dog-api/documentation/breed)
