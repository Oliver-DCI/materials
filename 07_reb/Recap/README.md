# React

## 1.1 React

**React** ist eine deklarative, effiziente und flexible **JavaScript-Bibliothek** zum Erstellen von Benutzeroberflächen (User Interfaces, UIs). Es wurde von Facebook entwickelt und ermöglicht es Entwicklern, komplexe UIs aus kleinen, isolierten Teilen, sogenannten **Komponenten**, aufzubauen.

- **Deklarativ:** Sie beschreiben, wie Ihre UI in einem bestimmten Zustand aussehen soll, und React kümmert sich um die notwendigen Aktualisierungen.
- **Komponentenbasiert:** Die UI wird in wiederverwendbare, in sich geschlossene Komponenten zerlegt.
- **Virtual DOM (VDOM):** React verwendet eine speicherinterne Darstellung der tatsächlichen DOM-Struktur (Document Object Model). Dies ermöglicht eine effiziente Aktualisierung, da React zuerst die Änderungen am VDOM vornimmt und dann nur die notwendigen minimalen Änderungen auf das tatsächliche (und langsamere) DOM anwendet.

---

### 1.2. React Rendering

**Rendering** in React ist der Prozess, bei dem React seine Komponenten aufruft, um zu bestimmen, was auf dem Bildschirm angezeigt werden soll.

1.  **Trigger:** Ein Rendering wird ausgelöst, wenn sich der **Zustand** (**state**) einer Komponente ändert (z. B. durch einen `useState`-Hook) oder wenn sich die **Eigenschaften** (**props**) der Komponente ändern.
2.  **Rendern der Komponente:** React ruft die entsprechende(n) Komponentenfunktion(en) auf. Diese Funktion(en) geben ein neues **React-Element** zurück (häufig in Form von **JSX**).
3.  **Diffing:** React vergleicht das neu zurückgegebene Element mit dem vorherigen Element im **Virtual DOM (VDOM)**.
4.  **Commit:** Nach dem Vergleich identifiziert React die minimalen Änderungen, die vorgenommen werden müssen, und **aktualisiert das tatsächliche DOM** nur an den Stellen, an denen sich etwas geändert hat.

Dieser Prozess stellt sicher, dass UI-Aktualisierungen schnell und effizient sind.

---

### 1.3 Event Handling

In React werden Ereignisse (Events) wie Mausklicks oder Tastatureingaben ähnlich wie im HTML-DOM behandelt, folgen aber der **CamelCase-Konvention** (z. B. `onClick` statt `onclick`) und der Wert ist eine **JavaScript-Funktion** statt eines Strings.

| Event-Handler  | Beschreibung                                                                                                                                                                                                              |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`onClick`**  | Wird ausgelöst, wenn ein Element (z. B. ein Button, Link oder DIV) **angeklickt** wird.                                                                                                                                   |
| **`onSubmit`** | Wird ausgelöst, wenn ein Formular (**`<form>`-Element**) **abgeschickt** wird. Wird oft verwendet, um die Standard-Neuladung der Seite zu verhindern (`event.preventDefault()`).                                          |
| **`onChange`** | Wird ausgelöst, wenn der Wert eines Eingabeelements (z. B. `<input>`, `<textarea>`, `<select>`) **geändert** wird. Ist essenziell, um den Zustand von Formulareingaben in React zu verfolgen (kontrollierte Komponenten). |

**Beispiel:**

```tsx
import React, { FormEvent } from "react";

function App() {
  // ## Wird ausgeführt, wenn der Benutzer in das Input tippt
  const handleChange = () => {
    console.log("Input geändert!");
  };

  // ## Verhindert das Neuladen der Seite beim Abschicken des Formulars
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Formular wurde abgeschickt!");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Registerform</h2>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            onChange={handleChange}
            placeholder="Username"
          />
          {/* Button löst Form-Submit aus */}
          <button type="submit">Registrieren</button>
        </div>
      </form>
    </div>
  );
}

export default App;
```

---

### 1.4. Hooks

**Hooks** sind spezielle Funktionen, die es Ihnen ermöglichen, **State** (Zustand) und andere React-Funktionen in **funktionalen Komponenten** zu "verankern" (hook in). Bevor Hooks in React 16.8 eingeführt wurden, war dies nur in sogenannten **Klassenkomponenten** möglich.

### `useState`

Der `useState`-Hook ist das Fundament für die Speicherung und Verwaltung von **veränderlichen Daten** (State) innerhalb einer funktionalen Komponente.

- **Zweck:** Ermöglicht es funktionalen Komponenten, **Zustandsvariablen** (State) zu speichern und zu verwalten.
- **Funktionsweise:** `useState` gibt ein **Array mit genau zwei Werten** zurück:
  1.  Die **aktuelle State-Variable**.
  2.  Eine **Setter-Funktion** zum Aktualisieren dieser Variablen.
- **Wichtig:** Das Aufrufen der Setter-Funktion **löst ein erneutes Rendering** der Komponente aus.

```tsx
function Counter() {
  // Initialwert ist 0
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h3>Aktueller Zählerstand: {count}</h3>
      <button onClick={increment}>Erhöhen (+1)</button>
      <button onClick={reset}>Zurücksetzen</button>
    </div>
  );
}
```

### `useEffect`

- **Zweck:** Ermöglicht die Durchführung von **Side Effects** (Nebenwirkungen) in funktionalen Komponenten, z. B. Datenabrufe, manuelle DOM-Manipulationen, das Einrichten von Abonnements oder Timern.
- **Funktionsweise:** Die Funktion, die Sie an `useEffect` übergeben, wird nach dem Rendern ausgeführt. Sie kann auch eine optionale **Cleanup-Funktion** zurückgeben, die ausgeführt wird, bevor die Komponente unmountet wird oder bevor der Effekt erneut ausgeführt wird.
- **Abhängigkeits-Array (`dependencies`):** Ein optionales Array als zweites Argument. Der Effekt wird nur dann erneut ausgeführt, wenn sich einer der Werte in diesem Array seit dem letzten Rendering geändert hat.
  - **Leeres Array (`[]`):** Der Effekt wird nur einmal nach der initialen Montage ausgeführt (ähnlich wie `componentDidMount` in Klassen).
  - **Weglassen des Arrays:** Der Effekt wird nach jeder Renderung ausgeführt.

```tsx
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/todos")
    .then((response) => response.json())
    .then((data) => {
      setTodos(data);
    })
    .catch((error) => {
      console.error("Fehler beim Laden der Todos:", error);
    });
}, []); // Läuft einmal beim Laden der Komponent
```

### 1.5 `useRef`

- **Zweck:** Ermöglicht es, einen **veränderbaren Wert** beizubehalten, der **kein erneutes Rendering** der Komponente auslöst, wenn er sich ändert.
- **Funktionsweise:** `useRef` gibt ein **Ref-Objekt** zurück, das die Eigenschaft `current` enthält, die anfänglich auf den übergebenen Wert gesetzt ist.
  - **Zugriff auf DOM-Elemente:** Die häufigste Verwendung ist der Zugriff auf ein DOM-Element (z. B. um den Fokus zu setzen). Sie übergeben das Ref-Objekt an das `ref`-Attribut eines JSX-Elements.
  - **Speichern von veränderbaren Werten:** Es kann auch verwendet werden, um jeden Wert zu speichern, der über Renderings hinweg beständig bleiben soll, ohne den Rendering-Lebenszyklus zu beeinflussen (z. B. Timer-IDs).

```tsx
import React, { useRef } from "react";
const inputRef = useRef(null);
const handleClick = () => {
  // Zugriff auf das echte DOM-Element
  const value = inputRef.current.value;
  console.log("Eingegebener Text:", value);

  // Fokus setzen
  inputRef.current.focus();
};

return (
  <div>
    <h3>useRef – Einfaches Beispiel</h3>

    <input ref={inputRef} type="text" placeholder="Etwas eingeben..." />

    <button onClick={handleClick}>Wert auslesen + Fokus setzen</button>
  </div>
);
```

## Links

- [All 12 useState & useEffect Mistakes Junior React Developers Still Make in 2025 - Video](https://www.youtube.com/watch?v=-yIsQPp31L0&t=1332s)
- [Every React Concept Explained in 12 Minutes - Video](https://www.youtube.com/watch?v=wIyHSOugGGw)
