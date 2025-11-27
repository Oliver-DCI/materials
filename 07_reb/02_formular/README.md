# Bearbeitungsformulare

**Lernziele**

- Formulare in React
- Kontrollierte Komponenten
- Unkontrollierte Komponenten
- Formularvalidierung
- Umgang mit mehreren Eingaben
- Ereignisse

## 1. Formulare in React

In React werden Formulare verwendet, um Benutzereingaben zu erfassen. Die Benutzereingaben werden dann zur Verarbeitung an den Server gesendet. React-Formulare ähneln HTML-Formularen, werden aber von React-Komponenten gesteuert

In React gibt es zwei Arten von Formularen:

- Kontrollierte Komponenten
- Unkontrollierte Komponenten

### 1.1 Kontrollierte Komponenten (`value ↔ setState`)

In kontrollierten Komponenten werden die Formulardaten von der React-Komponente verarbeitet. Die Formulardaten werden im Zustand der Komponente gespeichert, und der Zustand der Komponente wird aktualisiert, wenn der Benutzer mit dem Formular interagiert.

Hier ist ein Beispiel für eine gesteuerte Komponente:

```ts
import React, { useState } from "react";

function NameForm() {
  const [username, setuserName] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Hello, ${username}!`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" value={username} onChange={handleChange} />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}

export default NameForm;
```

In diesem Beispiel NameFormhandelt es sich um eine gesteuerte Komponente. Die Formulardaten werden in der nameZustandseigenschaft gespeichert, und die handleChangeFunktion aktualisiert diese nameEigenschaft, sobald der Benutzer etwas in das Eingabefeld tippt. Die handleSubmitFunktion wird beim Absenden des Formulars aufgerufen und zeigt eine Meldung mit dem Namen des Benutzers an.

### 1.2 Unkontrollierte Komponenten

In unkontrollierten Komponenten werden die Formulardaten vom DOM verwaltet. Die Formulardaten werden nicht im Zustand der Komponente gespeichert, und die Komponente wird nicht aktualisiert, wenn der Benutzer mit dem Formular interagiert.

Hier ein Beispiel für eine unkontrollierte Komponente:

```ts
import React from "react";

function NameForm() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = event.currentTarget.name.value;
    alert(`Hello, ${name}!`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" name="name" />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}

export default NameForm;
```

In diesem Beispiel NameFormhandelt es sich um eine unkontrollierte Komponente. Die Formulardaten werden vom DOM verarbeitet, und die handleSubmitFunktion liest die Formulardaten beim Absenden des Formulars aus dem DOM.

## 1.3 Verwendung von kontrollierten Komponenten im Vergleich zu unkontrollierten Komponenten

Für die meisten Anwendungsfälle werden kontrollierte Komponenten empfohlen, da sie ein besseres Benutzererlebnis bieten und die Implementierung der Formularvalidierung sowie die Abwicklung der Formularübermittlung vereinfachen.

Unkontrollierte Komponenten sind nützlich, wenn Sie Bibliotheken von Drittanbietern integrieren müssen oder wenn Sie Formulardaten auf eine andere Weise verarbeiten müssen.

## 1.4 Formularvalidierung

`handleChange` Die Formularvalidierung ist der Prozess, bei dem die Benutzereingaben überprüft werden, um sicherzustellen, dass sie bestimmte Kriterien erfüllen. In React können Sie die Formularvalidierung implementieren, indem Sie der Funktion Validierungslogik hinzufügen.

Hier ist ein Beispiel für die Formularvalidierung in einer kontrollierten Komponente:

```ts
import React, { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setName(value);

    if (value.length < 3) {
      setError("Name must be at least 3 characters long");
    } else {
      setError("");
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.length < 3) {
      setError("Name must be at least 3 characters long");
    } else {
      alert(`Hello, ${name}!`);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" value={name} onChange={handleChange} />
      </label>
      {error && <p>{error}</p>}
      <button type="submit">Submit</button>
    </form>
  );
}

export default NameForm;
```

In diesem Beispiel `NameForm`verfügt die Komponente über eine Validierungsregel, die besagt, dass der Name mindestens drei Zeichen lang sein muss. Die `handleChange`Funktion prüft die Namenslänge und gibt eine Fehlermeldung aus, falls der Name zu kurz ist. Die Fehlermeldung wird unterhalb des Eingabefelds angezeigt.

Die beste Bibliothek für Validierungen ist zod , wenn wir Zeit haben, können wir es in einem anderen Workshop behandeln.

## 1.5 Umgang mit mehreren Eingaben

In React können Sie mehrere Eingaben mithilfe des nameAttributs der Eingabeelemente verarbeiten. Sie können das nameAttribut verwenden, um das Eingabefeld zu identifizieren und den Zustand der Komponente entsprechend zu aktualisieren

Hier ein Beispiel für die Verarbeitung mehrerer Eingänge in einer gesteuerten Komponente:

```ts
import React, { useState } from "react";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Email: ${formData.email}, Password: ${formData.password}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>
      <label>
        Password:
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}

export default LoginForm;
```

## 2. Ereignisse

In React sind Ereignisse Objekte, die Informationen über die Interaktion des Benutzers mit dem DOM enthalten. Sie können Ereignisse verwenden, um Benutzereingaben zu verarbeiten, z. B. das Klicken auf eine Schaltfläche, das Eingeben von Text in ein Eingabefeld oder das Absenden eines Formulars

React stellt eine Reihe synthetischer Ereignisse bereit, die mit allen Browsern kompatibel sind. Mithilfe dieser Ereignisse können Sie Benutzereingaben in verschiedenen Browsern einheitlich verarbeiten.

Hier sind einige häufige Ereignisse in React:

## Übersichtstabelle

| Event            | Beschreibung                                                                       | Beispielhafte Verwendung   |
| ---------------- | ---------------------------------------------------------------------------------- | -------------------------- |
| **onClick**      | Wird ausgelöst, wenn ein Element angeklickt wird.                                  | Button anklicken           |
| **onChange**     | Wird ausgelöst, wenn sich der Wert eines Eingabefeldes ändert.                     | Texteingabe überwachen     |
| **onSubmit**     | Wird ausgelöst, wenn ein Formular abgeschickt wird.                                | Formular absenden          |
| **onFocus**      | Wird ausgelöst, wenn ein Element fokussiert wird.                                  | Eingabefeld bekommt Fokus  |
| **onBlur**       | Wird ausgelöst, wenn ein Element den Fokus verliert.                               | Eingabefeld verliert Fokus |
| **onKeyDown**    | Wird ausgelöst, wenn eine Taste gedrückt wird.                                     | Taste gedrückt halten      |
| **onKeyUp**      | Wird ausgelöst, wenn eine Taste losgelassen wird.                                  | Taste loslassen            |
| **onKeyPress**   | Wird ausgelöst, wenn eine Taste gedrückt wird (veraltet, sollte vermieden werden). | Eingaben erkennen          |
| **onMouseOver**  | Wird ausgelöst, wenn der Mauszeiger über ein Element bewegt wird.                  | Hover-Effekt               |
| **onMouseOut**   | Wird ausgelöst, wenn der Mauszeiger ein Element verlässt.                          | Hover-Ende erkennen        |
| **onMouseEnter** | Wird ausgelöst, wenn der Mauszeiger in ein Element eintritt.                       | Maus betritt Bereich       |

---

## Einfaches Beispiel (React)

```jsx
import { useState } from "react";

export default function DemoForm() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); // verhindert Seiten-Neuladen
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => console.log("Fokus erhalten")}
        onBlur={() => console.log("Fokus verloren")}
      />

      <button onClick={() => console.log("Button geklickt")}>Absenden</button>

      {submitted && <p>Formular wurde gesendet.</p>}
    </form>
  );
}
```

- [Florians Unterricht](https://github.com/dci-fw-tz-025-d01/07_REB/tree/main/07-reb-reb-02)
