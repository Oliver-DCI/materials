# React Router (Navigation bzw. Routing)

**Ziele**

- Eine React SPA mit Navigation zwischen mehreren Seiten (Home, Login, Register) erstellen.
- Nutzung von React Router v6.4+ (`<createBrowserRouter>`).
- Layout + NavBar wiederverwenden über <Outlet />
- TailwindCSS für einfaches Styling.

React router ist eine Bibliothek zur verwaltung der Navigation in React-Anwendung. Sie ermöglicht es,
**Single Page Aplikations(SPAs)** mit mehreren Ansichten bzw. Seiten zu bauen - **ohne dass der Browser neue geladen muss**.
Die URL im Browser wird dabei bestimmten Komponenten zugeordnet.

**Beispiel**

- **Haupseite:** `localhost:5173 ` ➡ `/`
- **About Seite:** `localhost:5173/about` ➡ `/about`
- **Login Seite:** `localhost:5173/login` ➡ `/login`

**Das bedeutet:**

- Je nach URL-Pfad wird eine andere Komponente gerendert.
- Da React auch in mobilen Apps (React Native) eingesetzt wird, ist Routing nicht im Kern von React enthalten, deswgen verwenden wir eine Bibliothek namens **`react-router-dom`**.

> Für Webanwendungen verwenden wir daher einen Browser-Router.

## Vorbereitung

1. **React Projekt anlegen**

   ```bash
    bun create vite         # bun
    npm create vite@latest. # npm

   ```

2. **React Router Installiere** `react-router-dom`
   ```bash
    bun add react-router-dom  # bun
    npm install react-router-dom # npm
   ```

## Organisation (Ordnerstruktur und Dateien)

```bash
src/
├─ main.tsx           → Einstiegspunkt
├─ utils/             → Router-Konfiguration
│  └─ routes.tsx      → Dort kommen allen Routen hinein
├─ layouts/           → Layout-Komponenten (z. B. Navbar + Outlet)
│  └─ MainLayout.tsx
├─ components/        → UI-Komponenten
│  ├─ NavBar.tsx
├─ pages/             → Seiten-Komponenten
│  ├─ Home.tsx
│  ├─ Login.tsx
│  ├─ Register.tsx
│  └─ NotFoundPage.tsx
└─ index.css
# App.jsx/tsx bleibt meist leer oder wird gar nicht benötigt, wenn man createBrowserRouter nutzt.
```

## React Router v6.4+ verwenden `react-router dom`

- React Router wird in deiner App eingebunden (z. B. über `createBrowserRouter` und `RouterProvider`).
- Wir werden `<createBrowserRouter>` verwenden, weil es moderner ist als klassicher `<BrowserRouter>`-Wrapper

### `createBrowserRouter`

`createBrowserRouter` ist eine Funktion, die einen Router erstellt, der das HTML5-Geschichtennavigations-API (pushState, replaceState und popstate-Event) verwendet. Dies ist die Standardmethode für moderne Webanwendungen, um Navigation ohne vollständiges Neuladen der Seite zu ermöglichen.

**Beispiel**

```tsx
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
// ...

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      // mehr ...
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
```

## Seiten erstellen + Router konfigurieren

1. **Pages anlegen** (`Home.tsx`, `Login.tsx`, `Register.tsx`)

2. **Layout erstellen** (`MainLayout.tsx`)

Die `Outlet` wird verwendet, um eine geschachtelte Routing-Struktur zu erstellen. Wenn eine Route untergeordneten Routen hat, wird Outlet verwendet, um die untergeordnete Route an der richtigen Stelle in der UI einzubetten.

**Beispiel**

```tsx
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

const MainLayout = () => {
  return (
    <>
      {/* Navigation immer sichtbar für die ganze App
      <NavBar />
      */}
      <main className="p-6">
        {/* Hier erscheinen alle Seiten */}
        <Outlet />
      </main>
      <footer>{/* Footer sichtbar für die ganze App*/}</footer>
    </>
  );
};

export default MainLayout;
```

3. **RouterProvider einbinden** (`main.tsx`)

Der `RouterProvider` ist eine der zentralen Komponenten von react-router-dom. Er stellt der gesamten Anwendung den Router zur Verfügung, der die verschiedenen Routen definiert und verwaltet. Der RouterProvider umhüllt deine Anwendung und sorgt dafür, dass Routing-Funktionalitäten in allen untergeordneten Komponenten verfügbar sind.

**Beispiel**

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from './App.tsx'
import { RouterProvider } from "react-router-dom";
import { routes } from "./utils/routes";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes} />;
  </StrictMode>
);
```

## Link und NavLink Eigenschaften

> 👉 In React Router sind diese Schilder unsere Navigation — und dafür gibt es <Link> und <NavLink>.
> In React benutzt man `<Link>` für normale Links und `<NavLink>` für die Navigation.
> React versorgt `<NavLink>` automatisch mit Informationen darüber, ob eine Route aktiv ist.

### Was ist `<Link>`

➡ Normaler NavigationsLink

➡ Er ersetzt den klassischen <a href="...">-Tag

➡ ABER: er lädt die Seite nicht neu — ideal für eine Single Page Application (**SPA**)

➡ `<Link>` wird verwendet, wenn man navigieren will, ohne besonderen Stil oder aktiven Zustand:

**Anwendung**

- Links
- Buttons, die auf andere Seiten führen, bzw. `Login/Register` Buttons
- Footer-Links
- Jede Navigation, die nicht wissen muss, ob sie gerade aktiv ist.

**Beispiel:**

```tsx
<Link to="/register">Registrieren</Link>
```

### Was ist `<NavLink>`?

➡ <NavLink> ist ein intelligenter Link

➡ Er weiß, ob die aktuelle Seite gerade aktiv ist oder nicht

> React Router liefert automatisch ein Objekt mit:

- `{ isActive: boolean }`
- `{ isPending: boolean }`
- `{ isTransitioning: boolean }`

**Warum braucht man einen aktiven Zustand?**
Wenn man im Shop ist, erwartet man:

```
Home   **Shop**   Login
         ↑
      hervorgehoben
```

Das ist wichtig für:

➡ Barrierefreiheit

➡ UX (Benutzer sollen sofort sehen, wo sie sind)

➡ Navigationsleisten

➡ Seitliche Menüs (Sidebar)

➡ Tabs in Dashboards

**Beispiel:**

1. **Mit `className`** (Bevorzugt): Du kannst eine Funktion übergeben, die basierend auf dem Status entscheidet, welche Klasse angewendet wird:
   ```tsx
   // With className
   <NavLink
     to="/shop"
     className={({ isActive }) =>
       // Bei Aktiv: Weiße, fette Schrift
       isActive
         ? "text-white font-bold"
         : // Bei Inaktiv: Helle graue Schrift
           "text-gray-300"
     }
   >
     shop
   </NavLink>
   ```
2. **Mit Style** Du kannst auch Inline-Styles übergeben:

```tsx
// With style
<NavLink
  to="/shop"
  style={({ isActive }) => ({
    color: isActive ? "white" : "#D1D5DB",
    fontWeight: isActive ? "bold" : "normal",
  })}
>
  shop
</NavLink>
```

### Vergleich `<Link>` vs `<NavLink>`

| Zweck                                    | `<Link>` | `<NavLink>` |
| ---------------------------------------- | -------- | ----------- |
| Einfach navigieren                       | ✅       | ❌          |
| Aktive Seite markieren                   | ❌       | ✅          |
| Navigation in Header                     | ❌       | ⭐ Ja       |
| Sidebar / Tabs                           | ❌       | ⭐ Ja       |
| Footer / Content Link                    | ⭐ Ja    | ❌          |
| Dynamische Klassen abhängig von Seite    | ❌       | ⭐ Ja       |
| Styling nach Zustand (hover/active/load) | begrenzt | sehr gut    |

## Referenz

- [Function createBrowserRouter](https://reactrouter.com/en/main/routers/create-browser-router)
- [Tutorial ](https://reactrouter.com/6.28.0/start/tutorial)
- [Beherrschen Sie React Router auf einfache Weise - Video ](https://www.youtube.com/watch?v=c02YoWR9gSY)

## Übungen

- [251201-reb-react-routing-part-I](https://classroom.github.com/a/fjkAOlf0)
