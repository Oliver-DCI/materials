# React-Zustandsverwaltung mit `useReducer`

## Lernziele

## 1.1 Staatsmanagement

- Es gibt mehrere Ansätze, um den Staat zu verwalten

- Es gibt sogar NPM-Bibliotheken, die nur dazu dienen, den Anwendungsstatus zu verwalten
  -Eine sehr bekannte davon heißt Redux
- Wir werden keine komplett separate State-Management-Bibliothek lernen
  - Es ist besser, zuerst die grundlegenden Konzepte zu lernen
  - Wenn du zum Beispiel Redux benötigst, kannst du es schnell lernen
- Heute lernen wir eine neue State-Management-Strategie

![alt text](./assest/image.png)

## 1.2 Der useReducer-Hook

Ein Reducer ist eine reine Funktion (Pure Function), die den aktuellen Zustand (`state`) und eine Anweisung (`action`) entgegennimmt und daraus einen neuen Zustand berechnet.

- Der useReducer-Hook basiert auf Konzepten, die von Redux `(state, action) => newState`eingeführt wurden.

  - Er ist eine Alternative zu `useState()`
  - Er eignet sich am besten für komplexe Zustände und Updates
  - Funktioniert anders als `useState()`

- `useReducer(countReducer, initialState)`nimmt 2 Argumente entgegen

  - Eine `reducer` Funktion, in diesem Fall `countReducer` und
  - Einen Anfangszustand `initialState`

- `useReducer` gibt ein Array mit 2 Elementen zurück:

  - **State:** Der aktuelle Datenzustand **_(z.B. der Warenkorb)_**
  - **Action:** Ein Objekt, das beschreibt, was passiert ist **_(z.B. "Produkt hinzufügt")_**
  - **Dispatch:**. Die Funktion, mit der du die Action an den Reducer sendest

- Du must selber die Aktionen definieren.

**Beispiel:** Wenn unser `useReducer` für einen Einkaufswagen ist, könnten unsere Aktionen wie folg sein:

- Produkt zum Einkaufswagen hinzufügen
- Produkt aus dem Einkaufswagen entfernen
- usw.

- Aktionen werden als Objekte versendet:

  - `{ type: "add_product", product: {id:1, price:42, name:"laptop"} }`
  - `{ type: "remove_product", productId: 1 }`
  - `{ type: "clear_cart" }`

## 1.3 Vergleich `useState` und `useReducer`

```tsx
// useState
const setStateInitial = 0;
const [state, setState] = useState(setStateInitial);

// useReducer
const useReducerInitial = { counter: 0 };
const [state, dispatch] = useReducer(reducer, useReducerInitial);
```

| Merkmal            | `useState`                                                            | `useReducer`                                               |
| ------------------ | --------------------------------------------------------------------- | ---------------------------------------------------------- |
| **Komplexität**    | Ideal für einfache Datentypen (Strings, Booleans).                    | Ideal für komplexe Objekte oder Arrays.                    |
| **Zustandslogik**  | Direkt in der Komponente.                                             | Ausgelagert in eine separate Reducer-Funktion.             |
| **Abhängigkeiten** | Schwerer zu handhaben, wenn der nächste State vom vorherigen abhängt. | Perfekt für Updates, die auf dem aktuellen State basieren. |
| **Testbarkeit**    | Schwerer isoliert zu testen.                                          | Sehr einfach zu testen, da es eine reine Funktion ist.     |

## 1.5 Anwendungsszenarium

- Einkaufskorb
- Komplexe Formulare
- Benutzerprofil

---

**Wozu dient de UserreducerHook?**

> Es ermöglicht die Verwaltung komplexerer Zustände oder solche deren Aktualisierung mehr Logik erfordert `useredu[2].

## 2. `useReducer` mit Typescript Schritt bei Schritt am Beispiel Count

### 2. 1. **Typ- Definition, InitialState und CounterReducer anlegen**

```tsx
// ## 1. State-Typ-Definieren
type CountState = {
  count: number;
};

// ## 2. Die Action-Typen definieren (Discriminated Union)
// ## Das sorgt dafür, dass TypeScript genau weiß, welche Payloads nötig sind.
type CounterAction =
  | { type: "increment" }
  | { type: "decrement" }
  // ## hier kann man selber einen festen Wert /bzw. dynamisch Wert eintragen
  // ## Wenn die Daten geladen sind:
  // ## const startApi = 12;
  // ## dispatch({ type: 'set', payload: startValueApi });
  | { type: "set"; payload: number }
  | { type: "reset" };

// ## 3. Initialer State
export const initialState: CounterState = { count: 0 };

// ## 4. Der Reducer mit Typ-Annotationen
// ## Der erste Parameter "state" definiert den aktuellen Zustand der Anwendung, während "action" die aktuelle Aktion zur Zustandsaktualisierung angibt.
// state:10, action.(state.count +1) := 11
export const counterReducer = (
  state: CounterState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case "increment":
      return {...state, count: state.count + 1 };
    case "decrement":
      /*  state.count > 0:= state.count - 1 ,  state.count <=0 : initialState */
      return { ..state, count: state.count > 0 ? state.count - 1: initialState };
    case "reset":
      return initialState;
    default:
      return state;
  }
};
```

### 2.2 Die Komponente (Counter)

In der Komponente nutzt man den payload, um die Eingaben aus den Feldern direkt in den State zu übergeben.

```tsx
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
```

## Referenz

1. [userReducer](https://react.dev/reference/react/useReducer)
2. [Using useReducer and a useCounter custom hook to implement a count.](https://medium.com/@phayvorononobi/using-usereducer-and-a-usecounter-custom-hook-to-implement-a-count-330547fdeb36)
3. [React Tutorial für Einsteiger - Mit React 19](https://reactjs.de/artikel/react-tutorial-deutsch/)
