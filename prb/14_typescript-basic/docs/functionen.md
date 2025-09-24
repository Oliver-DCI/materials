## Funktionen in Typescript

Beim Erstellen von Funktionen in TypeScript gibt es zusätzliche Konzepte, die in JavaScript nicht vorhanden sind.

### **1. Typisierung von Funktionsparameter und Rückgabewerten**

Die Magie von Typescript ist, dass man die Datentypen von Parameter und Rückgabewerten einer Funktion explizit festlegen muss. Dadurch werden die Fehler während einer Entwicklung vermieden.

Wenn wir den Typen nicht definieren, wird der Typ `any` verwendet und können wir errors haben.

- **Funktion mit Parameter**
  ```ts
  function greet(name: string) {
    console.log(`Hello, ${name}!`);
  }
  ```
- **Funktion ohne Parameter**

  - Wenn wir den Typen nicht definieren, wird der Typ `any` verwendet und können wir errors haben.

  ```ts
  function greet(name) {
    console.log(`Hello, ${name}!`);
  }
  ```

---

### **2. Funktionen mit Rückgabe**

- Die Funktion berechnet etwas und gibt ein Ergebnis zurück.
- Die Parameter `name` und `greeting` sind von Typ String (**_typisiert_**)
- Die Rückgabe der Funktion **`greet()`** gibt einen Wert vom Typ `string` zurück.

**Beispiel: 1**

<img src="../assets/function-1.png" alt="function-1" style="height:200px">

**Beispiel: 2**

- Die Parameter `a` und `b` sind als Zahlen fesgelegt(**_typisiert_**)
- Die Rückgabe der Funktion `add` soll einen Wert vom Typ `number` zurückgeben.

```ts
//example-2
function add(a: number, b: number): number {
  return a + b;
}
```

### **3. Funktion ohne Rückgabewert**

- Die Funktion macht etwas, gibt aber keinen Wert zurück.

- Die Funktion **`greet()`** gibt keinen Rückgabewert zurück, deswegen wird der Rückgabewert mit `void` deklariert.

<img src="../assets/function-3.png" alt="function-3" style="height:200px">

### **4. Optionale Parameter**

- Ein parameter ist nicht zwingen, wenn wir **`?`** (**_chaining -- optionale Parameter_**) verwenden.

  ```ts
  function welcome(name?: string): void {
    if (name) {
      console.log("Hallo, " + name);
    } else {
      console.log("Hallo, Gast!");
    }
  }
  ```

### **4. Arrow Funktion (Pfeilfunktionen)**

Arrow-Funktionen, auch Pfeilfunktionen genannt, sind eine kompaktere und modernere Art, Funktionen zu schreiben. Sie wurden mit ECMAScript 2015 (ES6) eingeführt und sind in TypeScript sehr beliebt.

- **Arrow Funktion mit explizitem Rückgabe**

  ```ts
  const addNumbers = (a: number, b: number): number => {
    return a + b;
  };
  ```

- **Arrow Funktion mit implizitem Rückgabe**

  ```ts
  const addNumbers = (a: number, b: number): number => a + b;
  ```

### **5. Überladene Funktionen**

Typescript ermöglicht die Überladung von Funktionen (**_function overloading_**), denn man kann den gleichen Funktiosnnamen verwenden, allerdings mit mehreren verschiedenen Funktionssignaturen.

Diese Funktion ist nützlich, wenn eine Funktion ähnliche Operationen für verschiedene Datentypen ausführt, wie zum Beispiel die add-Funktion, die sowohl Zahlen als auch Strings verarbeiten kann.

**Beispiel**

- Die Funktion `add` kann entweder zwei Zahlen, zwei Strings oder eine Zahl und ein String verarbeiten.
- Diese Signaturen sagen dem TypeScript-Compiler, wie die Funktion aufgerufen werden kann.

  ```ts
  //example-3
  function add(a: number, b: number): number;
  function add(a: string, b: string): string;
  function add(a: number, b: string): string;
  ```


[zurück zur Hauptseite](../README.md)
