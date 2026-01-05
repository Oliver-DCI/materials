# React

![text](./assest/html_css_ts.png)

- **HTML**: Gibt die Struktur der UI vor.
- **CSS**: Fügt den HTML-Elementen Style (Farben, Abstände etc.) hinzu
- **JavaScript**: Reagiert auf die User-Interaktion mit HTML-Elementen und löst weitere Prozesse aus.

## 1. React

### 1.1 Reacts Performance dank Virtual DOM

Die Geschwindigkeit von React beruht auf dem sogenannten Reconciliation Algorithmus und der Nutzung des Virtual DOM.

Beim **Rendern** von React-Komponenten werden diese in das sogenannte **Domain Object Model (DOM)** übersetzt.

**Kurz gesagt:** React wandelt Komponenten in die DOM-Struktur um. Da DOM-Änderungen aufwendig für den Browser sind (Neuberechnung von Styles, Layout und Painting), versucht React, diese effizient zu minimieren.

**Fazit**: Der Reconciliation Algorithmus nutzt das Virtual DOM, um Änderungen im Speicher effizient zu vergleichen, bevor er das langsame reale DOM minimal anpasst. Das macht React schnell und durch die **virtuelle DOM ist React Plattform-unabhängig**

### 1.2 React Compiler

Seit React 19 optimiert der Compiler unseren Code automatisch und macht manuelle Performance-Optimierungen überflüssig:

- **Automatische Memoization:** Keine `useMemo`, `useCallback`: Er erkennt automatisch, wann Komponenten neu gerendert werden müssen.
- **Bessere Performance:** Er transformiert deinen React-Code in optimiertes JavaScript, was zu schnelleren Apps führt.

## 2. React Struktur

### 2.1 Haupverzeichnis

Die wichtigste Datei ist `index.html` im Hauptverzeichnis und sie enthält:

![alt text](./assest/hauptverzeichnis-react.png)

### 2.2 Initialisierung

In `src/main.tsx` wird React initialisiert:

![alt text](./assest/main_react.png)

### 2.3 Komponenten

Um zu verstehen, wie eine React-Komponente aufgebaut ist, betrachten wir die Beispieldatei `App.tsx`.

- **Syntax**: Sie ist hier als Arrow Function (`const App = () => { ... }`) definiert.

- **Rückgabewert**: Sie muss einen einzelnen, zusammenhängenden Block von JSX/TSX zurückgeben.

  - JSX/TSX ist eine Syntaxerweiterung für JavaScript/TypeScript, die es erlaubt, HTML-Struktur (oder andere Komponenten) direkt im Code zu schreiben.

**Beispiel:**

```tsx
const App = () => {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
};
export default App;
```

- Jedes **React-Element** ist ein JavaScript Objekt, das ein bestimmtes HTML Element, wie es im DOM erscheint, beschreibt.
- React erweitert die JavaScript Syntax um diese XML-ähnlichen Tags namens JSX.

### 2.4 React-Element JavaScript-Objekte unter der Haube

- Wenn du Tags wie `<h1>` oder `<div>` in JS/TSX schreibst, erzeugst du damit ein React-Element.

```tsx
const name = "Anton";
const heading = <h1>Hello: {name} </h1>;
```

## 3. React Komponenten

Fast alles in React besteht aus Komponenten.
Eine Komponente ist eine wiederverwendware Funktion, die UI zurückgibt.

Es bibt:

- Hauptkomponenten (z.B. **App**)
- Unterkomponenten (z.B. **Test**)

**Besipiel:** Zwei einfache Komponenten

```tsx
// Hauptkomponenten
const App = () => {
  return (
    <div className="App">
      <h1>Hello, Komponent-App!</h1>
      <Test>
      {/* Props */}
      <Greeting name="Mimi">
      <User name="Anton" age={18}>
    </div>
  );
};

export default App;

const Test = () => {
  return (
    <div className="App">
      <h1>Hello, Test-Komponente!</h1>
      <Test>
    </div>
  );
};
```

### Warum Komponenten wichtig sind?

- Code ist übersichtlicher
- UI ist wiederverwendbar
- Änderungen sind einfacher
- Große Apps lassen sich besser strukturieren

## 4. Props(Properties)

Eine der wichtigsten Eigenschaften von React ist der Umgang mit Daten, der über Eigenschaften ( Props) erfolgt.
**Props**:

- (Properties) sind **Eingabewerte für React-Komponenten**
- werden an Komponenten **übergeben**
- machen Komponenten **flexibel**
- können nicht geändert(**Read Only**) werden

```tsx
type GreetingProps = {
  name: string;
};

const Greeting = ({ name }: GreetingProps) => {
  return <h1>Hello {name}</h1>;
};

type UserProps = {
  name: string;
  age: number;
};

const User = ({ name, age }: UserProps) => {
  return (
    <p className="">
      <span className="text-xl font-bold"> Name: </span> {name},{" "}
      <span className="text-xl font-bold"> Alter:</span> {age}
    </p>
  );
};
```

## 5. State

State speichert veränderbare Daten innerhalb einer Komponente
und sorgt dafür, dass sich die Oberfläche automatisch aktualisiert.

> 👉 Wenn sich der State ändert, rendert React die Komponente neu.

### Wofür wird State verwendet?

State wid benutzt für:

- Formular-Eingaben
- Ein-/Aus-Status (Toggle)
- Sichtbar / Unsichtbar
- Daten, die der Benutzer verändert

### Wichtige Regeln für State

- Immer `setState` verwenden:

  ```tsx
  // Bsp: Allgememeine Deklaration
  const [state, setState] = useState();
  // // Deklariere eine neue State-Variable, die wir "count" nennen werden
  const [count, setCount] = useState<number>(0);

  // State für Likes und Dislikes
  const [likes, setLikes] = useState<number>(initialLikes);
  const [dislikes, setDislikes] = useState<number>(initialDislikes);
  ```

- Für Berechnungen verwende:

  ```tsx
  setState(prev => prev + 1). // for count

  ```

## Referenz

- [Wie man React, das JavaScript-Framework, verwendet](https://www.taniarascia.com/getting-started-with-react/)
- [Reactivity](https://component-party.dev/?f=svelte5-react)
- [React v19.2](https://react.dev/learn/state-a-components-memory)
- [React Tutorial für Einsteiger - Mit React 19](https://reactjs.de/artikel/react-tutorial-deutsch/)

## Videos

- [TypeScript in React – KOMPLETTES Tutorial (Crashkurs)](https://www.youtube.com/watch?v=TPACABQTHvM)
