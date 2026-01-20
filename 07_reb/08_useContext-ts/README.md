# 1 useContext

## Lernziele

- Das Problem der Propellerbohrung verstehen
- Den useContext-Hook verstehen
- Wann verwende ich useContext und wann verwende ich nur props?
- Staatliche Verwaltungen
- Wann Sie Zustandsverwaltungsbibliotheken verwenden und wann Sie useContext verwenden.

## 1.1 Prop Drilling und die Lösung durch useContext

Prop Drilling bezeichnet den Prozess, bei dem Daten über mehrere Ebenen hinweg von einer Elternkomponente an tief verschachtelte Kindkomponenten weitergegeben werden.

Oft müssen dabei Komponenten als „reine Vermittler“ fungieren: Sie nehmen Props entgegen und reichen sie weiter, ohne die Daten selbst zu verwenden. Dies führt zu verschiedenen Problemen:

- **Schlechte Wartbarkeit:** Änderungen an der Datenstruktur erfordern Anpassungen in allen Komponenten der Kette.

- **Erschwerte Lesbarkeit:** Der Code wird unübersichtlich, da Komponenten mit unnötigen Informationen überladen werden.

- **Fehleranfälligkeit:** Je tiefer die Hierarchie, desto schwieriger ist es nachzuvollziehen, woher ein bestimmter Wert ursprünglich stammt.
  **Beispiel für das props drilling:**

```tsx
import React from "react";

const App = () => {
  const user = { name: "John", age: 30 };

  return (
    <div>
      <h1>App</h1>
      <Child user={user} />
    </div>
  );
};

const Child = ({ user }) => {
  return (
    <div>
      <h2>Child</h2>
      <GrandChild user={user} />
    </div>
  );
};

const GrandChild = ({ user }) => {
  return (
    <div>
      <h3>GrandChild</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
};

export default App;
```

In diesem Beispiel wird das Objekt von einer Komponente zur nächsten und dann von dieser wieder zur dritten Komponente `user` weitergegeben. Die erste Komponente benötigt das Objekt nicht , muss es aber an die zweite Komponente weitergeben . Dies ist ein Beispiel für Props Drilling.

## 1.2 Die Lösung: useContext

Um dieses Problem zu umgehen, bietet React die Context API mit dem useContext Hook an. Anstatt Daten mühsam durch jeden Level zu „Props Drilling“, erstellt man einen zentralen „Daten-Speicher“ (Context).

### Grundidee von `useContext`

`useContext` ist eine Möglichkeit, Daten global zu teilen, ohne sie über viele Komponenten als Props weiterzugeben.

---

### Schritt für eine gute Struktur

1. **Typen definieren**
2. **Context erstellen**
3. **Provider bauen:** Eine übergeordnete Komponente stellt die Daten bereit.
4. **Custom Hook erstellen**
5. **Context verwenden (consum)**: Jede beliebige Kindkomponente kann direkt auf diese Daten zugreifen, egal wie tief sie im Komponentenbaum liegt.

## **Vorteil:** Die Vermittler-Komponenten bleiben sauber und müssen keine Props mehr weiterreichen, die sie nicht selbst benötigen.

---

![alt text](./assesst/image.png)

**Anwendungsbeispiel Kontext**

```tsx
import React, { createContext, useContext, ReactNode } from "react";

// 1. Definiere ein Type/Interface für die Daten
type User = {
  name: string;
  age: number;
};

// 2. Erstelle den Context mit einem passenden Typ.
// Da der Context beim Start oft null ist, nutzen wir <User | undefined>.
const UserContext = createContext<User | undefined>(undefined);

// 3. (Optional aber Best Practice) Ein Custom Hook für sichereren Zugriff
const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserContext.Provider");
  }
  return context;
};
// ####
const App = () => {
  const user: User = { name: "John", age: 30 };

  return (
    <UserContext.Provider value={user}>
      <h1>App</h1>
      <Child />
    </UserContext.Provider>
  );
};

const Child = () => {
  return (
    <div>
      <h2>Child</h2>
      <GrandChild />
    </div>
  );
};

const GrandChild = () => {
  // Nutzung des Custom Hooks statt direkt useContext
  const user = useUser();

  return (
    <div>
      <h3>GrandChild</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
};

export default App;
```

In diesem Beispiel `UserContext` wird das Objekt mithilfe der `createContext` Funktion erstellt. Die `App` Komponente stellt das userObjekt dem Kontext mithilfe der `UserContext.Provider` Komponente bereit. Die `GrandChild` Komponente kann dann `user` mithilfe des Hooks auf das Objekt zugreifen, ohne es über die Komponente `useContext` weitergeben zu müssen.

```txt
CountProvider
 └── Layout
      └── Child
           └── Grandchild

```

### Wann sollte man useContext verwenden?

- Wenn Sie viele Props-drilling haben und diese vermeiden möchten.
- Wenn Sie einen globalen Zustand haben, auf den mehrere Komponenten zugreifen müssen.
- Wenn Sie ein Design oder eine Lokalisierung haben, auf die von mehreren Komponenten zugegriffen werden muss.
- Wenn Sie viele Komponenten haben, die auf dieselben Daten (normalerweise einen globalen Zustand) zugreifen müssen.

### Typische Anwendungsfälle für Zustandsverwaltungsbibliotheken

- Wenn Sie über viele **globale Zustände** verfügen, auf die von mehreren Komponenten zugegriffen werden muss.
- Wenn Sie viele komplexe Zustände haben, die verwaltet werden müssen:
  - Benutzerauthentifizierung,
  - Formularstatus
  - Theme
  - Sprache
  - Zähler

## Wann sollte man useContext und wann State-Management-Bibliotheken verwenden?

- Verwenden Sie diese Option, `useContext` wenn Sie über eine kleine Menge globaler Zustände verfügen, auf die von mehreren Komponenten zugegriffen werden muss.
- Verwenden Sie State-Management-Bibliotheken, wenn Sie über viele globale Zustände verfügen, auf die mehrere Komponenten zugreifen müssen, oder wenn Sie über viele komplexe Zustände verfügen, die verwaltet werden müssen **(Die State-Management-Bibliotheken sind leistungsfähiger und flexibler als useContext )**.

### Vergleichstabelle: Props vs. Context

| Thema               | Props                        | Context                |
| ------------------- | ---------------------------- | ---------------------- |
| Datenweitergabe     | Von Eltern zu Kind           | Global verfügbar       |
| Zwischenkomponenten | Müssen Props weiterreichen   | Nicht notwendig        |
| Code-Sauberkeit     | Wird schnell unübersichtlich | Deutlich sauberer      |
| Geeignet für        | Lokale Daten                 | Globale Daten          |
| Typische Beispiele  | Button-Text, Callback        | Theme, Auth, Zähler    |
| TypeScript          | Einfach                      | Wichtig für Sicherheit |
| Wartbarkeit         | Sinkt bei vielen Ebenen      | Hoch                   |
| Lernaufwand         | Niedrig                      | Mittel                 |

---

## Referenz

- [How to use React Context with TypeScript](https://blog.logrocket.com/how-to-use-react-context-typescript/)
- [Der React-Kontext hat sich geändert (vollständiges Tutorial v19)](https://www.youtube.com/watch?v=3WLVsxlVTxk)
