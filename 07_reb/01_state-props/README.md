# Props

## Lernziele

- Verständnis von Props
- Zweck von Props
- Props übergeben
- Standard-Props
- Props mit Destructuring
- Children-Props
- Beispiele mit Objekt- und Array-Props
- Verwendung mit TypeScript

---

## Was sind Props?

Props sind ein Mechanismus in React, um Daten von einem Eltern- zu einem Kind-Component zu übergeben.
Sie sind **schreibgeschützt (Read only)** und **unveränderlich**. Ein Kind-Component darf die übergebenen Props nicht verändern.

### Beispiel (JavaScript)

```jsx
import React from "react";

const App = () => {
  return (
    <div>
      <Hello name="Jan Dies" />
    </div>
  );
};

const Hello = (props) => {
  return <h1>Hello {props.name}</h1>;
};

export default App;
```

Im Beispiel oben wird der Prop `name` an das `Hello`-Component übergeben und dort ausgegeben.

---

## Warum Props?

Props ermöglichen das Wiederverwenden derselben Komponente mit unterschiedlichen Daten.

```jsx
import React from "react";

const App = () => {
  return (
    <div>
      <Hello name="Jan Dies" />
      <Hello name="Jana Das" />
    </div>
  );
};

const Hello = (props) => {
  return <h1>Hello {props.name}</h1>;
};

export default App;
```

Anstatt zwei verschiedene Komponenten zu erstellen, wird eine einzige Komponente mehrfach mit unterschiedlichen Werten verwendet.
Props funktionieren ähnlich wie **Funktionsparameter**.

---

## Children-Props

Mit `props.children` können ganze Elemente oder Komponenten an ein anderes Component übergeben werden.

```jsx
import React from "react";

const App = () => {
  return (
    <div>
      <Hello name="John Doe">
        <p>Dies ist ein Children-Prop.</p>
      </Hello>
    </div>
  );
};

const Hello = (props) => {
  return (
    <div>
      <h1>Hello {props.name}</h1>
      {props.children}
    </div>
  );
};

export default App;
```

---

## Beispiele: Objekt- und Array-Props (TypeScript)

### Objekt-Prop

```tsx
type User = {
  firstName: string;
  age: number;
};

const App = () => {
  const userData: User = { firstName: "Anna", age: 28 };

  return <UserInfo user={userData} />;
};

export default App;

/* #### UserInfo.tsx */
type UserInfoProps = {
  user: User;
};

const UserInfo = ({ user }: UserInfoProps) => {
  return (
    <p>
      {user.firstName} ist {user.age} Jahre alt.
    </p>
  );
};
```

---

### Array-Prop

```tsx
type ListProps = {
  items: string[];
};

const List = ({ items }: ListProps) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

const App = () => {
  const fruits = ["Apfel", "Banane", "Orange"];

  return <List items={fruits} />;
};

export default App;
```

---

- [Florians Unterricht](https://github.com/dci-fw-tz-025-d01/07_REB/tree/main/07-reb-reb-01)
