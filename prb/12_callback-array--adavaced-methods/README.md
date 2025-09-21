# Arrow Funktion, Höhere Funktionen und Callbacks & advanced Array

![The Magical Trio of JavaScript: Map, Filter, and Reduce](https://cdn.hashnode.com/res/hashnode/image/upload/v1719510547053/1ef392c1-0fd0-4a3b-9fdf-eef6f1e802be.png?w=1600&h=840&fit=crop&crop=entropy&auto=compress,format&format=webp)

## **1. Wiederholung: Arrow-Funktionen**

Arrow-Funktionen (Pfeilfunktionen) sind eine **kompakte Syntax**, um Funktionen zu schreiben. Sie sind besonders nützlich für **anonyme Funktionen** und vereinfachen den Code, indem sie `function` und `return` in vielen Fällen überflüssig machen.

- **Syntax:** `(Parameter) => Ausdruck`
- **Implizites `return`:** Bei einzeiligen Funktionen wird das Ergebnis automatisch zurückgegeben.

**Beispiel:**

```js
// ## Traditionelle Funktion
const addNormal = function (a, b) {
  return a + b;
};

// ## Arrow-Funktion mit explizitem return
const addArrowExplicit = (a, b) => {
  return a + b;
};

// ## Arrow-Funktion mit implizitem return (kompakter)
const addArrowImplicit = (a, b) => a + b;

console.log(addArrowImplicit(1, 3)); // Ausgabe: 4
```

---

## **2. Höhere Funktionen & Callbacks**

In JavaScript sind Funktionen **"First-Class Citizens"**, was bedeutet, dass du sie wie jede andere Variable behandeln kannst. Sie können einer Variable zugewiesen, als Argument an eine andere Funktion übergeben oder als Rückgabewert einer Funktion verwendet werden.

### Funktionen höherer Ordnung (Higher-Order Functions)

Eine Funktion höherer Ordnung ist eine Funktion, die **mindestens eine andere Funktion als Argument** annimmt oder **eine Funktion zurückgibt**. Die bekanntesten Beispiele sind die Array-Methoden wie `map()`, `filter()` und `reduce()`.

**Bekannte Beispiele:**
Hier ist eine übersichtliche **Tabelle über Array-Methoden in JavaScript** mit erweiterten Informationen, damit deine Studis es besser verstehen können:

| Methode         | Beschreibung (einfach)                                        | Rückgabewert                                 | Typische Verwendung                         | Beispielcode                              |
| --------------- | ------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------- | ----------------------------------------- |
| **`map()`**     | Wandelt jedes Element in etwas Neues um.                      | Neues Array mit transformierten Werten       | Daten umformen (z. B. Zahlen verdoppeln)    | `[1,2,3].map(x => x*2) // [2,4,6]`        |
| **`filter()`**  | Wählt nur die Elemente aus, die eine Bedingung erfüllen.      | Neues Array mit gefilterten Werten           | Aus einer Liste passende Elemente auswählen | `[1,2,3,4].filter(x => x%2===0) // [2,4]` |
| **`reduce()`**  | Kombiniert alle Elemente zu **einem** Wert.                   | Ein einzelner Wert (Zahl, Objekt, String, …) | Summen, Produkte oder Objekte berechnen     | `[1,2,3].reduce((a,b)=>a+b,0) // 6`       |
| **`forEach()`** | Führt eine Funktion für jedes Element aus (ohne Rückgabe).    | `undefined` (kein neues Array)               | Aktionen mit Nebeneffekten (z. B. loggen)   | `[1,2,3].forEach(x=>console.log(x))`      |
| **`find()`**    | Gibt das **erste** Element zurück, das die Bedingung erfüllt. | Ein einzelnes Element oder `undefined`       | Das erste passende Element finden           | `[1,2,3].find(x=>x>1) // 2`               |
| **`some()`**    | Prüft, ob **mindestens ein** Element die Bedingung erfüllt.   | `true` oder `false`                          | Überprüfung, ob etwas existiert             | `[1,2,3].some(x=>x>2) // true`            |
| **`every()`**   | Prüft, ob **alle** Elemente die Bedingung erfüllen.           | `true` oder `false`                          | Validierung von Daten                       | `[1,2,3].every(x=>x>0) // true`           |
| **`flat()`**    | Macht verschachtelte Arrays flach.                            | Neues Array                                  | Arrays vereinfachen                         | `[1,[2,3]].flat() // [1,2,3]`             |
| **`flatMap()`** | Kombination von `map()` und `flat()`.                         | Neues Array                                  | Transformation + Flattening                 | `[1,2].flatMap(x=>[x,x*2]) // [1,2,2,4]`  |

👉 Wichtig:

- `map`, `filter`, `reduce`, `flat`, `flatMap` geben **ein neues Array oder Wert zurück** → **funktional**.
- `forEach` verändert nichts, sondern führt nur Aktionen aus → **prozedural**.

### 2.1 **Callback-Funktionen**

Eine **Callback-Funktion** ist eine Funktion, die als **Argument** an eine höhere Funktion übergeben und zu einem späteren Zeitpunkt ausgeführt wird. Sie "ruft zurück" (call back), wenn die aufrufende Funktion ihre Aufgabe beendet hat.

**Gründe für Callbacks:**

- **Asynchrone Operationen:** Sie werden häufig verwendet, wenn die Dauer einer Operation (z.B. Datenbankabfrage, API-Aufruf) unbestimmt ist. Die Callback-Funktion wird dann ausgeführt, sobald die Operation abgeschlossen ist.

- **Flexibilität & Wiederverwendbarkeit:** Sie ermöglichen es, generische Funktionen zu schreiben, die für verschiedene Zwecke wiederverwendbar sind.

**Beispiel für eine Callback-Funktion:**

```js
// ## Higher Order Funktion, akzeptiert als return eine Function
function createGreet(greeting) {
  return function (name) {
    console.log(`${greeting}, ${name}!`);
  };
}

// ## createGreet wird mit einer Begrüßung aufgerufen
const greetHello = createGreeter("Hi");
greetHello("Matthias"); // Ausgabe: Hello, John!

// Creating another greeter function with a different greeting
const greetGoodbye = createGreeter("Goodbye");
greetGoodbye("Alice"); // Output: Goodbye, Alice!
```

---

## **3. Pseudo-`map()` & Pseudo-`filter()` Array Methoden**

Um die Funktionsweise von `map()` und `filter()` zu verstehen, bauen wir sie selbst nach. Dies zeigt, wie höhere Funktionen und Callbacks in der Praxis zusammenarbeiten.

### 3.1 Pseudo-`map()`

Die `myMap()`-Funktion soll ein Array und eine Callback-Funktion (oft `callback` oder `transformFunction` genannt) als Argumente annehmen. Sie iteriert über das Array, wendet die Callback-Funktion auf jedes Element an und speichert das Ergebnis in einem neuen Array, das sie am Ende zurückgibt.

**Aufgabe:** Schreibe eine Funktion `myMap(array, transformFunction)`, die ein neues Array zurückgibt, in dem jedes Element durch die `transformFunction` modifiziert wurde.

#### Pseudo-Code: für die Map-Funktion

---

**Funktion:** `myMap(array, callback)`

1.  **Initialisierung:** Erstelle ein leeres Array mit dem Namen `newArray`.
2.  **Iteration:** Gehe jedes Element im eingegebenen `array` durch.
3.  **Transformation:** Wende die `callback`-Funktion auf das aktuelle Element an, um dessen Wert zu transformieren. _(Verwende eine neue Variable namens `transformedValue` )_
4.  **Hinzufügen:** Füge das transformierte Element dem `newArray` hinzu.
5.  **Rückgabe:** Gib das neu erstellte `newArray` zurück.

**Beispiel**

```js
const numbers = [2, 4, 5, 6];
const squaredNumbers = myMap(numbers, (num) => num * num);

console.log(squaredNumbers); // Ausgabe: [4, 16, 25, 36]
```

### 3.2 Pseudo-`filter()`

Die `myFilter()`-Funktion nimmt ebenfalls ein Array und eine Callback-Funktion an. Sie iteriert über das Array, wendet die Callback-Funktion auf jedes Element an und fügt das Element nur dann zu einem neuen Array hinzu, wenn die Callback-Funktion `true` zurückgibt.

#### Pseudo-Code: für die Filter-Funktion

---

**Funktion:** `myFilter(array, callback)`

1.  **Initialisierung:** Erstelle ein leeres Array mit dem Namen `newArray`.
2.  **Iteration:** Gehe jedes Element im eingegebenen `array` durch.
3.  **Überprüfung:** Wende die `callback`-Funktion auf das aktuelle Element an, um eine Bedingung zu überprüfen.
4.  **Auswahl:** Wenn die Bedingung erfüllt ist (die `callback`-Funktion `true` zurückgibt), füge das aktuelle Element dem `newArray` hinzu. _(Verwende eine neue Variable namens `filteredValue`)_
5.  **Rückgabe:** Gib das neu erstellte `newArray` zurück.

**Beispiel**

```js
const moreNumbers = [10, 15, 20, 25, 30];
const evenNumbers = myFilter(moreNumbers, (num) => num % 2 === 0);

console.log(evenNumbers); // Ausgabe: [10, 20, 30]
```

---

## **Zusammenfassung: Advanced Array Methods vs. Loops**

Die Wahl zwischen **Advanced Array Methods** (wie `map()`, `filter()`, `reduce()`) und traditionellen **Loops** (`for`, `while`) hängt von den Anforderungen ab. Beide sind nützlich, aber sie unterscheiden sich in ihrer Anwendung und ihren Eigenschaften.

#### 👉**Wann du Advanced Array Methods verwenden solltest**

Advanced Array Methods sind für die **funktionale Programmierung** 🧑‍💻 konzipiert und bieten eine höhere Abstraktionsebene. Das bedeutet, dass sie sich auf das **"Was"** konzentrieren (z. B. "Ich möchte jedes Element umwandeln") und nicht auf das **"Wie"** (z. B. "Gehe von Index 0 bis zum Ende und führe eine Operation durch").

- **Vorteile:**
  - **_Kürzerer und lesbarer Code:_** Sie reduzieren die Komplexität und machen den Code leichter verständlich, da der Zweck der Operation sofort erkennbar ist.
  - **_Weniger Fehleranfällig:_** Du musst dich nicht selbst um die Indizes oder die Endbedingung der Schleife kümmern, was häufige Fehler vermeidet.
  - **_Standardisierte Operationen:_** Sie sind für häufige Aufgaben wie das Filtern, Transformieren oder Reduzieren von Arrays optimiert.

#### 👉 **Wann du klassische Loops verwenden solltest**

Klassische Loops geben dir mehr **Kontrolle** 🕹️ über den Iterationsprozess. Sie eignen sich besser für spezielle Anwendungsfälle, die von den Standardmethoden nicht abgedeckt werden.

- **Vorteile:**
  - **_Volle Kontrolle:_** Du kannst die Iteration jederzeit mit `break` oder `continue` abbrechen oder überspringen. Dies ist bei den meisten Array Methods nicht möglich.
  - **_Flexibilität:_** Du kannst in beide Richtungen iterieren, mehrere Zählvariablen verwenden oder auf verschiedene Arrays gleichzeitig zugreifen.
  - **Performance-Optimierung:** In sehr komplexen Szenarien kann eine handgeschriebene Schleife unter bestimmten Umständen eine etwas bessere Performance bieten.

---

### 🎯 Die richtige Methode wählen: Loops vs. Array Methods

| Merkmal               | Array-Methoden                                   | Schleifen                            |
| :-------------------- | :----------------------------------------------- | :----------------------------------- |
| **Code-Stil**         | Modern & elegant ✨                              | Klassisch & flexibel ⚙️              |
| **Lesbarkeit**        | Fokus auf das Ziel ("Was") 🎯                    | Fokus auf den Ablauf ("Wie") 🗺️      |
| **Kontrolle**         | Weniger Kontrolle, kein `break` 🛑               | Volle Kontrolle, `break` möglich 🚦  |
| **Typische Aufgaben** | Daten umwandeln (`map`), auswählen (`filter`) 📊 | Suchen, abbrechen, komplexe Logik 🕵️ |
| **Lernkurve**         | Leicht zu verstehen ✔️                           | Grundlegend und vielseitig ♾️        |

## Aufgabe

- [250922-pbr-advanced-array-method-I](https://classroom.github.com/a/BivuSssC)

## Referenz

- [How to Use map(), filter(), and reduce() in JavaScript](https://www.freecodecamp.org/news/map-filter-reduce-in-javascript/)
- [What are Higher Order Functions in Javascript ...](https://www.freecodecamp.org/news/higher-order-functions-explained/)
- [wikipedia-Rückruffunktion ](https://de.wikipedia.org/wiki/R%C3%BCckruffunktion)
- [MDN- Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function)
- [Simplify your JavaScript – Use .map(), .reduce(), and .filter](https://medium.com/poka-techblog/simplify-your-javascript-use-map-reduce-and-filter-bd02c593cc2d)
