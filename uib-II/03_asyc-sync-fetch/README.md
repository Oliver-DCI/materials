# Einführung: Promises, .then()/.catch(), async/await und Fetch

## 🎯 Unser Ziel für heute: Schluss mit dem Einfrieren!

**Das Problem:** JavaScript läuft im Browser auf einem einzigen **Haupt-Thread**. Stellt euch das wie einen **einzigen Koch** in einer Küche vor. Wenn dieser Koch blockierende Arbeit leistet (z. B. auf das Eintreffen einer Zutat warten muss, während er stillsteht), **friert die gesamte Benutzeroberfläche ein**.

**Unsere Lösung:** Wir lernen, lange oder langsame Aufgaben (wie das Laden von Daten aus dem Internet) zu starten, **ohne** den Haupt-Thread zu blockieren. Die UI bleibt flüssig, und der Nutzer ist glücklich!

<!-- ![](https://images.inc.com/uploaded_files/image/1920x1080/getty_106535542_970647970450096_67303.jpg) -->

<img src ="https://images.inc.com/uploaded_files/image/1920x1080/getty_106535542_970647970450096_67303.jpg" withd= "50%" alt= "promises">

## 1. Callbacks vs. Promises: Der große Sprung

### 1.1. Callbacks

Callbacks waren die ursprüngliche Lösung für asynchrone Aufgaben, führten aber bei voneinander abhängigen Operationen schnell zur "Callback Hell" (Pyramide der Verzweiflung). Diese tiefe Verschachtelung macht den Code unleserlich, schwer wartbar und kompliziert in der Fehlerbehandlung.

**Beispiel**

```js
// Funktion A (async) übergibt das Ergebnis an Funktion B (Callback)
ladeDaten(url, function (fehler, daten) {
  if (fehler) {
    // ... Fehler behandeln
  } else {
    // ... Daten verwenden
  }
});
```

**Beispiel (Callback Hell)**.

```js
asyncAufgabe1(function (ergebnis1) {
  asyncAufgabe2(ergebnis1, function (ergebnis2) {
    asyncAufgabe3(ergebnis2, function (ergebnis3) {
      // Extrem tiefe Verschachtelung und schwer zu warten
      console.log("Fertig!", ergebnis3);
    });
  });
});
```

## 2 Promises

Ein **Promise** ist wie ein **formelles Versprechen** für ein zukünftiges Ergebnis: Es sagt uns, dass eine asynchrone Aufgabe **irgendwann** abgeschlossen sein wird.

Ein Promise hat während seines Lebenszyklus genau **drei Zustände**:

| Zustand                          | Bedeutung (kurz)                  | Beispiel (Kaffee)                    |
| :------------------------------- | :-------------------------------- | :----------------------------------- |
| **Pending** (Ausstehend)         | Aufgabe läuft noch                | ☕ Barista bereitet den Kaffee zu    |
| **Fulfilled** (Erfüllt/Resolved) | Aufgabe erfolgreich abgeschlossen | ✅ Kaffee kommt an                   |
| **Rejected** (Abgelehnt)         | Aufgabe fehlgeschlagen            | ❌ Bestellung verloren – kein Kaffee |

**Wichtig:** Ein Promise kann **nur einmal** von **Pending** zu **Fulfilled** oder **Rejected** wechseln und bleibt danach in diesem endgültigen Zustand (**Settled**).

**Beispiel**

```js
const coffeeOrder = new Promise((resolve, reject) => {
  // Dieser Teil wird synchron ausgeführt, aber die darin enthaltene
  // setTimeout-Funktion ist ASYNCHRON.
  console.log("➡️ Barista starts preparing the order...😎");

  // Simulate the async work (e.g., waiting for the coffee machine)
  setTimeout(() => {
    // Simuliert eine 70% Erfolgschance (Math.random() > 0.3)
    if (Math.random() > 0.3) {
      // Wenn erfolgreich: Promise WIRD ERFÜLLT (Fulfilled).
      resolve(" ☕️ Your coffee is ready!");
    } else {
      // Wenn fehlerhaft: Promise WIRD ABGELEHNT (Rejected).
      reject(new Error("⚠️ Error while making coffee: machine broken."));
    }
  }, 3000); // 3 seconds wait time (simulates preparation time)
});
```

## 2. Promises Konsumieren `

Stell dir vor, eine komplexe Aufgabe ist nicht nur ein Schritt (Kaffee machen), sondern eine ganze Kette von Schritten (Kaffee machen ➡️ Milch aufschäumen ➡️ Kuchen backen ➡️ zur Kasse bringen). Um das elegant zu erledigen, brauchen wir Promise Chaining.

### 2.1 `.then()` und `.catch()`- Ketten

Diese Funktionen sind die Verarbeiter des Promises. Sie erlauben es uns, den asynchronen Ablauf flach und sequentiel zu steuern, ohne in die "Callback Hell" zurückzufallen.
Die Methode `.then()` ist der Standardweg, um einen **erfolgreich erfüllten** (`fulfilled`/`resolved`) Promise-Wert entgegenzunehmen.

#### 2.1.1 `.then()`: Die Weitergabe des Erfolgs

erhält den Erfolgswert; kann selbst einen Wert oder ein neues Promise zurückgeben — dadurch Ketten möglich.

#### 2.1.2 `catch`: Die zentrale Fehlerzentrale

`.catch()` fängt Fehler (**Fehler-Handler**) aus der Kette (auch aus vorherigen `.then()`s).

**Ketten-Beispiel:**

```js
coffeeOrder
  .then((message) => {
    console.log("successfull", message);
  })
  .catch((error) => {
    // The .catch() block is executed ONLY if reject() is called (Error).
    // [Will be executed after approx. 1.5s]
    console.error("error:", error.message);
  })
  .finally(() => {
    console.log(" Order processing completed.");
  });

// ## short
coffeeOrder
  .then((message) => console.log("successfull", message))
  .catch((error) => console.error("error:", error.message))
  .finally(() => console.log(" Order processing completed."));
```

**Zusammenfassung**

Dank des Chaining-Mechanismus bleiben unsere asynchronen Schritte lesbar und sequenziell, und das zentrale Fehler-Handling macht unseren Code robust.

Gern, hier ist der Abschnitt zu `async`/`await` **kurz, knapp und didaktisch** optimiert:

---

## 3. `async` / `await`: Syntactic Sugar für Promises 🍬

`async` und `await` sind die moderne, eleganteste Art, Promises zu nutzen. Sie ermöglichen es uns, asynchronen Code so zu schreiben, dass er **sequenziell** und **synchron** aussieht, aber im Hintergrund den Haupt-Thread **nicht blockiert**.

| Schlüsselwort | Funktion                                                                                                                       | Analogie (Bestellung)                                                                                                             |
| :------------ | :----------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| **`async`**   | Wird vor eine Funktion gesetzt und sorgt dafür, dass die Funktion **immer ein Promise** zurückgibt.                            | Sie kennzeichnen sich als **"Kunde mit Bestellung"**.                                                                             |
| **`await`**   | Kann nur _innerhalb_ einer `async` Funktion verwendet werden. Es **pausiert** die Funktion, bis das Promise abgeschlossen ist. | Sie **warten geduldig** am Tresen, bis Ihr Kaffee fertig ist, erlauben dem Barista (dem Browser) aber, andere Kunden zu bedienen. |

Die Fehlerbehandlung erfolgt hier nicht über `.catch()`, sondern über den bekannten **`try { ... } catch (error) { ... }`**-Block. Dadurch wird das Aussehen des Codes noch vertrauter.

**Async/Await-Beispiel:**

```js
async function handleCoffeeOrder() {
  console.log("➡️ Start order processing (async/await)...");

  // Der try-Block entspricht dem .then() Teil
  try {
    // 'await' pausiert die Ausführung HIER, bis das Promise abgeschlossen ist.
    // Wenn das Promise resolved, wird der Wert in 'message' gespeichert.
    const message = await coffeeOrder;

    console.log("successful:", message); // Erfolg (entspricht .then())
  } catch (error) {
    // Wenn das Promise rejected (Fehler), springt die Ausführung HIERHER.
    // Dies fängt den Fehler aus dem Promise ab (entspricht .catch()).
    console.error("error:", error.message);
  } finally {
    // Der finally-Block wird immer ausgeführt, genau wie bei Promises.
    console.log(" Order processing completed.");
  }
}

// Die asynchrone Funktion muss aufgerufen werden, damit der Code startet
handleCoffeeOrder();
console.log("Synchronous code continues running..."); // Wird sofort ausgeführt
```

Vorteile: bessere Lesbarkeit, leichter zu debuggen. Nachteil: `try/catch` für Fehler.

## 4. Fetch API — prak

Sehr gern! Hier ist der Abschnitt zur **Fetch API** optimiert, prägnant zusammengefasst und erklärt, warum diese Werkzeuge essenziell sind.

---

## 4. Fetch API — 🌐

Die `Fetch API` ist der moderne, Promise-basierte Standard für **HTTP-Anfragen** in JavaScript (Daten vom Server laden).

| Feature               | Erklärung (Warum wir es brauchen)                                                                                                                                                                         |
| :-------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`fetch()`**         | Gibt **zwei Promises** zurück. Wir brauchen das erste Promise für den **Status** (Header) und das zweite für die **Daten** (`.json()` oder `.text()`).                                                    |
| **Fehlerbehandlung**  | `fetch()` resolved auch bei 404/500-Status-Codes! Wir müssen den HTTP-Status **manuell prüfen** (`if (!response.ok) throw...`). **Grund:** Fetch rejectet nur bei **Netzwerkfehlern**.                    |
| **`AbortController`** | Ermöglicht das **vorzeitige Abbrechen** einer gestarteten Anfrage. Dies ist essenziell, um Ressourcen zu sparen und Race Conditions (Konflikte durch mehrere, schnell gestartete Anfragen) zu verhindern. |
| **Typisierung (TS)**  | Bei der Verwendung von TypeScript hilft die Typisierung (`interface` oder `type`), die Struktur der erwarteten Serverdaten zu definieren und Fehler beim Zugriff zu vermeiden.                            |

### Zusammenfassung

`fetch()` ist der Industriestandard. Wir nutzen es, um Daten abzurufen, müssen aber aufgrund seines Designs stets die **manuelle Statusprüfung** (`res.ok`) und **robuste Fehlerbehandlung** (`.catch()` oder `try...catch`) integrieren.
**Kurz-Beispiel (async/await + Fehlerprüfung):**

```js
async function fetchTodo() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const todo = await res.json();
    console.log(todo);
  } catch (err) {
    console.error("Fetch-Fehler:", err.message);
  }
}
fetchTodo();
```

**Typed Fetch (TypeScript)**

```ts
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as Todo[];
}
```

## Referenz

- [Was ist Render-Blocking?)](https://ladezeit-optimierung.com/lexikon/render-blocking/)
- [JavaScript Promises: eine Einführung](https://web.dev/articles/promises?hl=de)
- [Callbacks, Promises](https://www.freecodecamp.org/news/asynchronous-programming-in-javascript-examples/?ref=dailydev)
- [Error Handling for fetch in TypeScript](https://dev.to/jesterxl/error-handling-for-fetch-in-typescript-4kcm)

- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
