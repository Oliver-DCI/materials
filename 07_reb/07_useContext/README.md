# REACT.js - Wissensbasis

## Inhaltsverzeichnis

- [Ein neues Projekt erstellen](#ein-neues-projekt-erstellen)

  - [NodeJs - Projekt](#nodejs---projekt)
  - [TypeScript - Projekt](#typescript---projekt)
  - [Projekt starten](#projekt-starten)
  - [Projekt bauen](#projekt-bauen)

- [Wichtige Hooks: Zusammenfassung](#wichtige-hooks-zusammenfassung)

  - [useState](#usestate)
    - [Verwendung](#verwendung)
    - [Beispiel](#beispiel)
    - [Vorteile](#vorteile)
  - [useEffect](#useeffect)
    - [Funktionsweise](#funktionsweise)
    - [Beispiel](#beispiel-1)
    - [Vorteile](#vorteile-1)
  - [useContext](#usecontext)
    - [Beispiel](#beispiel-2)
    - [Vorteile](#vorteile-2)
    - [Beispielanwendungen](#beispielanwendungen)
  - [useReducer](#usereducer)
    - [Beispiel 1](#beispiel-1---reducer)
    - [Beispiel 2](#beispiel-2---reducer)
    - [Beispielanwendungen](#beispielanwendungen---reducer)

- [Das Grundgeruest fuer eine REACT.js-Anwendung](#das-grundgeruest-fuer-eine-reactjs-anwendung)

  - [React `<StrictMode>`](#react-strictmode)
  - [Wichtiger Hinweis](#wichtiger-hinweis)
  - [Wichtige Komponenten](#wichtige-komponenten-einer-reactjs---anwendung)

- [Routing](#routing)

  - [Beispielanwendung](#beispielanwendung)

- [Beispielanwendungen](#beispielanwendungen-1)

- [Beispiel `useState` & `useEffect`](#bespiel-1---basisprojekt-unter-nutzung-von-usestate-und-useeffect)
  - [TypeScript / JavaScript](#typscript--javascript)

## Ein neues Projekt erstellen

### NodeJs - Projekt

- `npm create vite@latest my-react-app -- --template react`

### TypeScript - Projekt

- `npm create vite@latest my-react-ts-app -- --template react-ts`

### Projekt starten

- `npm run dev`

### Projekt bauen

- `npm run build`
- Die entsprechenden Dateien werden in den `dist` - Ordner bereitgestellt.

## Wichtige Hooks: Zusammenfassung

| Hook                        | Zweck                                                                                                                    |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| [`useState`](#usestate)     | Ermöglicht das Hinzufügen von State in funktionalen Komponenten. Gibt State und Setter zurück.                           |
| [`useEffect`](#useeffect)   | Verwaltet Nebenwirkungen wie Datenladen, Event Listener oder Timer. Läuft nach Rendern oder bei Abhängigkeitsänderungen. |
| [`useContext`](#usecontext) | Zugriff auf React Context, vermeidet Props-Drilling, macht Daten global verfügbar.                                       |
| [`useReducer`](#usereducer) | Alternative zu useState für komplexere State-Logik, nutzt Reducer-Funktion. |
| [`useCallback`](#usecallback) | useCallback sorgt dafür, dass React dir bei jedem Render dieselbe Funktion zurückgibt, solange sich die Abhängigkeiten nicht ändern. D.h., es wird die Referenz auf die Funktion zurueckgegeben und keine neue Funktion erstellt. Damit wird die Performance erhoeht und nicht unnoetig gerendert.|
| `useMemo` | Memoisiert Werte, um teure Berechnungen nur bei Bedarf auszuführen. |
| `useRef` | Speichert veränderbare Referenzen, oft für DOM-Referenzen oder mutable Variablen. |
| `useImperativeHandle` | Definiert Instanzwerte für Parent-Komponenten, wenn ref weitergereicht wird. |
| `useLayoutEffect` | Wie useEffect, aber synchron nach DOM-Änderungen. Für Layout-Messungen und DOM-Manipulation. |
| `useDebugValue` | Anzeige von Debug-Informationen in React DevTools. |
| `useLoaderData` | Laden von Routing-Daten bevor die Komponente rendert (Beim Routing - `loader`) |
| `useFetcher` | Dynamisches UI-Fetches (Filter, Suche, etc.). Laedt gefilterte Daten von loader |
| `useRevalidator` | fuehrt den `loader` erneut aus, ohne die Route zu wechseln. |

## useState

```text
useState ist ein React-Hook, der es ermöglicht, in funktionalen Komponenten einen internen Zustand (State) zu verwalten. Er gibt ein Array mit zwei Elementen zurück: dem aktuellen Zustand und einer Funktion, um diesen Zustand zu aktualisieren.
```

### Verwendung

```js
const [state, setState] = useState(initialValue);
```

- `state`: Der **_aktuelle Wert_** des Zustands.
- `setState`: **_Funktion_**, um den **_Zustand zu ändern_**. Ein Aufruf mit einem neuen Wert führt zu einem Re-Render der Komponente.
- `initialValue`: Der **_Anfangswert_** des Zustands, kann ein beliebiger Datentyp sein.

### Beispiel

```js
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Der aktuelle Wert ist: {count}</p>
      <button onClick={() => setCount(count + 1)}>Erhöhe</button>
    </div>
  );
}
```

- In diesem Beispiel wird ein Zähler implementiert, der bei jedem Klick auf den Button den Wert um 1 erhöht.

### Vorteile

- Ermöglicht das Verwalten von lokalem Zustand in funktionalen Komponenten.
- Einfach zu verwenden und zu verstehen.
- Führt bei Zustandsänderungen zu einer effizienten Aktualisierung der UI.

## useEffect

```text
Der React-Hook useEffect ermöglicht es dir, Nebenwirkungen (Side Effects) in funktionalen Komponenten zu verwalten. Nebenwirkungen sind Operationen, die außerhalb der reinen Berechnung des UI-Renderings stattfinden, wie z.B. Datenabrufe, Event-Listener, Timer oder das manuelle Manipulieren des DOM.
```

### Funktionsweise

`useEffect` nimmt zwei Argumente entgegen:

- Eine Funktion, die den Effekt beschreibt. Diese Funktion wird nach jedem Rendern der Komponente ausgeführt.
- Optional ein Array von Abhängigkeiten (Dependencies). Nur wenn sich eine dieser Abhängigkeiten ändert, wird der Effekt erneut ausgeführt.
  - Der Array sollte immer mit angegeben werden, auch leer. Dann wird dieser nur einmal ausgefuehrt und Endlosschleifen koennen so verhindert werden.

### Beispiel

```js
import React, { useState, useEffect } from "react";

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + 1);
    }, 1000);

    // Cleanup-Funktion, die beim Unmount oder vor dem nächsten Effekt ausgeführt wird
    return () => clearInterval(interval);
  }, []); // Leeres Abhängigkeitsarray: Effekt läuft nur einmal beim Mount

  return <div>Sekunden: {count}</div>;
}
```

### Vorteile

- Sauberes Trennen von Logik und Nebenwirkungen.
- Vermeidet Speicherlecks durch Cleanup-Funktionen.
- Ermöglicht das Reagieren auf Änderungen von Props oder State.

## useContext

```text
useContext ist ein React-Hook, mit dem du den Context in funktionalen Komponenten nutzen kannst. Context erlaubt es, Daten oder Funktionen global in der Komponenten-Hierarchie bereitzustellen, ohne sie über Props durch jede Komponente weiterreichen zu müssen.
```

- `useContext` nimmt als Argument das Context-Objekt **_(erstellt mit React.createContext)_** und gibt den aktuellen Wert dieses Contexts zurück.

### Beispiel

```js
import React, { useContext } from "react";

const ThemeContext = React.createContext("light");
const ThemeUpContext = createContext(() => {});

function ThemedButton() {
  const theme = useContext(ThemeContext); // Hole die Daten aus dem Context.
  const setTheme = useContext(ThemeUpContext); // Hole die Funktion aus dem Context.

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className={theme}
    >
      Ich bin ein {theme} Button{" "}
    </button>
  );
}

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={theme}>
      <ThemeUpContext.Provider value={setTheme}>
        <ThemedButton />
      </ThemeUpContext.Provider>
    </ThemeContext.Provider>
  );
}
```

### Vorteile

- **_Vermeidet_** das sogenannte **_"Prop Drilling"_** (Props durch viele Komponenten weiterreichen).
- **_Erlaubt_** das **_Teilen von globalen Daten_** wie Themes, Benutzerdaten oder Spracheinstellungen.
- Macht den **_Code übersichtlicher und wartbarer_**.

### Beispielanwendungen

- [Beispiel 1](./react-tut-04/)
- [Beispiel 2](./react-tut-05/)

## useReducer

> `useReducer` ist ein REACT-Hook, mit dem ***komplexere Zustandslogiken*** verwaltet werden koennen. ***Statt mehrere einzelne*** `useState` - Aufrufe zu kombinieren, wird eine `Reducer` - Funktion definiert, die den ***aktuellen Zustand*** und ***eine Aktion*** entgegennimmt und daraus den ***neuen Zustand*** berechnet.

> `useReducer` ist demnach nichts anderes, als eine ***Zustandsmaschine*** (State - Machine).

- Definiere Zustaende
- Definiere Aktionen
- Definiere die Reducer-Funktion

### Beispiel 1 - Reducer

Reducer.tsx
```ts
interface State {
  count: number;
}

type Action =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset"; payload: number };

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: action.payload };
    default:
      return state;
  }
}
```

- Das ***Interface*** `State` definiert den Status.
- Der ***Status*** wird als ***Parameter*** der `reducer - Funktion` uebergeben und auch zurueckgegeben.
- ***Action*** definiert alle ***zugehoerigen Aktionen***, die in Abhaengigkeit vom aktuellen Status den Status wechseln koennen.
- Die `reducer - Funktion` handelt in Abhaengigkeit von der Aktion und aendert entsprechend den Status.

Counter.tsx
```ts
import { useReducer } from "react";
import { reducer } from "./reducer/Reducer";

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset", payload: 0 })}>
        Reset
      </button>
    </>
  );
}
```

- `dispatch` ist eine ***Funktion***, die React bereitstellt, um den Status zu aendern.
  - die `dispatch - Funktion` ***uebergibt*** die ***Aktion*** an das React State Management
  - ***intern*** ruft die `dispatch - Funktion` die ***reducer - Funktion*** auf.

### Beispiel 2 - Reducer

Reducer.tsx
```ts
type State = "neutral" | "traurig" | "gluecklich";

type Action =
  | { type: "streicheln" }
  | { type: "zwicken" }
  | { type: "kuessen" };

export function reducer(state: State, action: Action): State {
    switch (state) {
        case 'neutral':
            if (action.type === 'streicheln') return 'gluecklich';
            if (action.type === 'kuessen') return 'gluecklich';
            if (action.type === 'zwicken') return 'traurig';
            return state;
        case 'traurig':
            if (action.type === 'streicheln') return 'neutral';
            if (action.type === 'kuessen') return 'gluecklich';
            if (action.type === 'zwicken') return 'traurig';
            return state;
        case 'gluecklich':
            if (action.type === 'streicheln') return 'gluecklich';
            if (action.type === 'kuessen') return 'gluecklich';
            if (action.type === 'zwicken') return 'traurig';
            return state;
        default:
            return state;
    }
}
```

- Ich habe ***drei Zustaend***e (neutral, traurig und gluecklich)
- In ***Abhaengigkeit*** vom ***aktuellen Zustand*** und der ***aktuellen Aktion*** wird ein ***neuer Zustand*** gesetzt.

App.tsx
```ts
import { useReducer } from 'react'
import './App.css'
import { reducer } from './reducer/Reducer'

function App() {
  const [state, dispatch] = useReducer(reducer, 'neutral');

  return (
    <>
      <h1>Mein Freunding</h1>
      
      <p>Aktueller Zustand: {state}</p>
      <button onClick={() => dispatch({type: 'streicheln'})}>Streicheln</button>
      <button onClick={() => dispatch({type: 'kuessen'})}>Kuessen</button>
      <button onClick={() => dispatch({type: "zwicken"})}>Zwicken</button>
    </>
  )
}

export default App
```

- Die `dispatch - Funktion` ueber gibt die aktuelle Aktion, die Abhaengig vom aktuellen Zustand einen neuen Zustand setzt. 

### Beispielanwendungen - Reducer

- [Beispiel 1](./react-tut-06/)
- [Beispiel 2](./react-tut-07/)

## useCallback

> `useCallback` sorgt dafür, dass React bei jedem Render dieselbe Funktions‑Referenz zurückgibt, solange sich die Abhängigkeiten > nicht ändern.
> Das bedeutet:
> - Es wird keine neue Funktions‑Referenz erzeugt, solange die Dependencies gleich bleiben.
> - Dadurch bleiben Props stabil → React.memo‑Childs rendern nicht unnötig neu.
> - Das kann die Performance verbessern — aber nur in Situationen, in denen die stabile Referenz wirklich etwas verhindert (z. B. > > Re‑Renders).

Beim `ersten Render` wird die Funktion einmal erzeugt. `Danach` wird `nur die Referenz` wiederverwendet.

### Syntax

```js
const memoizedFn = useCallback(fn, [dependencies]);
```

- **Funktionsweise:**
  - React gibt dir eine stabile Funktionsreferenz zurück.
  - Diese Referenz ändert sich nur, wenn sich eine der angegebenen Dependencies im Array verändert.
  - Ohne useCallback würde bei jedem Render eine neue Funktion erzeugt werden.

### Beispiel
```js
function Parent() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <>
      <button onClick={increment}>+1</button>
      <Child onClick={increment} />
    </>
  );
}

// Mit `React.memo` rendert Child nur, wenn sich die Prop onClick ändert. Durch ``useCallback`` bleibt `onClick stabil`, daher 
// rendert Child nicht neu.
const Child = React.memo(function Child({ onClick }) {
  console.log("Child render");
  return <button onClick={onClick}>Child Button</button>;
});
```
- Mit `React.memo` rendert Child nur, wenn sich die `Prop onClick ändert`. Durch ``useCallback`` bleibt `onClick stabil`, daher rendert Child nicht neu.

### Zusammenfassung

> Wenn ich kein useCallback benutzen wuerde, wuerde bei jedem Rendern von Parent() die Funktion neu erstellt und damit wuerde sich onClick aendern. Trotz React.memo wuerde Child dennoch ebenfalls gerendert werden.

> Wenn du kein useCallback benutzt, wird bei jedem Render von Parent() die Funktion neu erstellt.
Dadurch ändert sich die Referenz von onClick.
Und obwohl Child mit React.memo umhüllt ist, wird es trotzdem neu gerendert.

[Beispielanwendung](./react-tut-08/)


## Das Grundgeruest fuer eine REACT.js-Anwendung

main.jsx:

```js
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

App.jsx:

```js
import { useState } from "react";
import "./App.css";
import Greetings from "./components/Greetings";
import Counter from "./components/Counter";
import KeyboardDemo from "./components/KeyEvent";
import Posts from "./components/ApiFile";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Greetings name="Enrico" sureName="Gehring" />

      <Counter />
      <KeyboardDemo />

      <div id="file-api">
        <h3>File API</h3>
        <Posts />
      </div>
    </>
  );
}

export default App;
```

### React `<StrictMode>`

```text
In React ist <StrictMode> eine spezielle Komponente, die ausschließlich im Entwicklungsmodus verwendet wird, um zusätzliche Prüfungen und Warnungen zu aktivieren. Sie hilft Entwicklern, potenzielle Probleme im Code frühzeitig zu erkennen und die Codequalität zu verbessern.
```

### Wichtiger Hinweis

- `StrictMode` wirkt nur im Entwicklungsmodus und hat keine Auswirkungen auf den Produktions-Build.
- Es ist eine reine Hilfskomponente, die keine UI rendert.

### Wichtige Komponenten einer REACT.js - Anwendung

Beispiel:

```js
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Greetings name="Enrico" sureName="Gehring" /> //Dies sind weitere
      React-Elemente, die eingebunden werden.
      <Counter /> //Dies sind weitere React-Elemente, die eingebunden werden.
      <KeyboardDemo /> //Dies sind weitere React-Elemente, die eingebunden
      werden.
      <div id="file-api">
        <h3>File API</h3>
        <Posts /> //Dies sind weitere React-Elemente, die eingebunden werden.
      </div>
    </>
  );
}

export default App;
```

- Diese Funktion `App()` definiert ein neues HTML-Element App, welche via `<App />` eingebunden werden kann. Siehe [hier main.jsx](#das-grundgeruest-fuer-eine-reactjs-anwendung).
- Die Funktion `App()` muss die Funktion `return (...)` aufrufen, welches den entsprechenden HTML-Code zurueckgibt, der angezeigt werden soll.
- Zum Schluss muss die Funktion exportiert werden `export default App;`.

## Routing

> Das Routing stellt die Navigation zwischen den Seiten in REACT zur Verfuegung

**<u>Notwendige Installation:</u>** `npm install react-router-dom@latest`

### Wichtig Imports:

```js
import { Routes, Route } from "react-router-dom";
```

### Beispiel Version 6:

```js
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Products from "../pages/Products.jsx";
import Product1 from "../pages/Products/Product-1.jsx";
import Product2 from "../pages/Products/Product-2.jsx";
import Product3 from "../pages/Products/Product-3.jsx";
import Users from "../pages/Users.jsx";
import UsersAddress from "../pages/Users/UsersAddress.jsx";
import UsersData from "../pages/Users/UsersData.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />}>
        <Route index element={<Product1 />} />
        <Route path="product1" element={<Product1 />} />
        <Route path="product2" element={<Product2 />} />
        <Route path="product3" element={<Product3 />} />
      </Route>
      <Route path="/users" element={<Users />}>
        <Route index element={<UsersData />} />
        <Route path="usersaddress" element={<UsersAddress />} />
        <Route path="usersdata" element={<UsersData />} />
      </Route>
    </Routes>
  );
}
```
- Routing via `Route`.
- `index` gibt an, welches der Kindkomponente als Default geladen werden soll.
In unserem Fall `Product1`
- Verlinkungen auf Unterseiten muessen zwischen den Tags der Hauptseite stehen

```js
<Route path="/users" element={<Users />}>
  <Route index element={<UsersData />} />
  <Route path="usersaddress" element={<UsersAddress />} />
  <Route path="usersdata" element={<UsersData />} />
</Route>
```

- Hier ist `/users` die Hauptseite.
- Alle Unterseiten muessen innerhalb des `Hauptseiten-Tags` stehen.
- Die Funktion `AppRoutes` muss auf der `obersten Hauptseite` stehen. Z.B. `App.jsx`

```js
import { Link } from "react-router-dom";
import AppRoutes from "./Routing/routes.jsx";
import "./App.css";

function App() {
  return (
    <>
      <div>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/">Start</Link>
          <Link to="/about">Über uns</Link>
          <Link to="/products">Produkte</Link>
          <Link to="/users">Benutzer</Link>
        </nav>

        <AppRoutes />
      </div>
    </>
  );
}

export default App;
```
- **Projekt erstellen:** `npm create vite@latest routing-V6 -- --template react`
- **React-Router-Dom installieren:** `npm install react-router-dom@latest`

<!-- Trenner -->

- Die `Verlinkungen` werden immer mit dem Tag `<Link>`, `NavLink` und `useNavigate` eingeleitet.
- Das Attribut `to` gibt an, wo der `Link hinfuehren soll`. Dies ist der `path in unserer Route`.
- Das **_REACT-Tag_** `AppRouts` gibt die entsprechend der Route `geawehlte Seite` aus. Die Seite wird Quasi hier hineingeschrieben.

<!-- Trenner -->

- Aehnlich verhaelt es sich mit Unterseiten.
- Die `Verlinkung` wird ebenfalls mit `<Link>` eingeleitet und dem `Namen der Unterseite`.
- Das Tag `<Outlet />` ist hier **notwendig**, um die entsprechenden `Unterseiten anzeigen zu lassen`.

<!-- Trenner -->

- **<u>Das folgende Beispiel zeigt dies an Hand der Haupseite `/users`.</u>**

```js
import { Link, Outlet } from "react-router";

export default function Users() {
  return (
    <>
      <h1>Auf meiner Usersseite</h1>

      <nav style={{ display: "flex", gap: 12 }}>
        <Link to="usersaddress">Benutzeradressen</Link>
        <Link to="usersdata">Benutzerdaten</Link>
      </nav>

      <Outlet />
    </>
  );
}
```

### Beispielanwendung

- [Beispielanwendung - Routing in REACT - Version 6](./react-tut-03/)

### Beispiel Version 7:

> Im Folgenden werden nur die Unterschiede zum vorherigen Kapitel [Version 6](#version-6) aufgezeigt.

**main.jsx**
```js
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
- Die `main.jsx` laedt ganz normal die Komponente `<App>`. 

**routes.jsx**
```js
import Layout from "./components/Layout";
import Weather from "./components/Weather";
import Setting from "./components/Settings";
import NotFound from "./components/NotFound";
import { createBrowserRouter } from "react-router-dom";

const appRoutes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Weather /> },
      { path: "weather", element: <Weather /> },
      { path: "settings", element: <Setting /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export const router = createBrowserRouter(appRoutes);
```
- Die Routes werden in einem Array abgelegt.
- Kindelemente haben denselben Aufbau.
    - In einem Kindelement kann ich weitere Kindelement schreiben, die wiederum Routen auf Komponenten setzen.
    - **Wichtig:** Bei Kindelementen `path` kein `/`.
- Die Routes **(appRoutes)** muessen via `createBrowserRouter` in den Router geladen werden.

**App.jsx**
```js
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes'

function App() {
  return (
    <>
      <h1>Routing Example - React Routing Version 7</h1>
      <RouterProvider router={router} />
    </>
  )
}

export default App
```
- Via der Komponente `<RouterProvider>` werden die Routes geladen.

- [Beispielanwendung - Routing in REACT - Version 7](./react-tut-09/)

## Beispielanwendungen

- [Beispiel 1 - `TypeScript` Anwendung mit `useState` und `useEffect`](./react-tut-01/)
- [Beispiel 2 - `JavaScript` Anwendung mit `useState` und `useEffect`](./react-tut-02/)
- [Beispiel 3 - `JavaScript` Anwendung mit `Routing Version 6`](./react-tut-03/)
- [Beispiel 9 - `JavaScript` Anwendung mit `Routing Version 7`](./react-tut-07/)
- [Beispiel 4 - `JavaScript` Anwendung mit `useContext` Version 1](./react-tut-04/)
- [Beispiel 5 - `JavaScript` Anwendung mit `useContext` Version 2](./react-tut-05/)
- [Beispiel 6 - `TypeScript` Anwendung mit `useReducer` Version 2](./react-tut-06/)
- [Beispiel 7 - `TypeScript` Anwendung mit `useReducer` Version 2](./react-tut-07/)
- [Beispiel 8 - useCallback](./react-tut-08/)

## Bespiel 1 - Basisprojekt unter Nutzung von `useState` und `useEffect`

Das folgende Beispiel zeigt eine Grundstruktur in React einmal mit TypeScript und einmal mit JavaScript.

### [TypeScript](./react-tut-01/) / [JavaScript](./react-tut-02/)

- Das Beispiel wurde mit vite erstellt. Hierzu [hier fuer TypeScript](#typescript---projekt) und [hier fuer JavaScript](#nodejs---projekt) schauen.
- Das Beispiel zeigt, wie ein REACT.js Progamm aufgebaut ist und verschiedene Element geladen werden.
- Auch wird die Nutzung von `useState` und `useEffect` gezeigt.
