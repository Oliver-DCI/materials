# Scope & Node.js ES-Module

## Der Scope in Javascript

Willkommen zu den Grundlagen des Scopes in JavaScript. Der Scope (dt. Geltungsbereich) definiert, wo eine Variable in deinem Code zugänglich ist. Das ist ein grundlegendes Konzept, um Fehler zu vermeiden und den Überblick über deine Variablen zu behalten.

- Es gibt hauptsächlich zwei Arten von Scopes:

  - Global-Scope 🌍
  - Block-Scope 🧱

- **ES6** bietet eine neue Möglichkeit, Variablen mithilfe des letSchlüsselworts zu deklarieren. Das letSchlüsselwort ähnelt dem varSchlüsselwort, mit dem Unterschied, dass diese Variablen einen blockierten Gültigkeitsbereich haben

---

### 1. Global-Scope (Die oberste Ebene)

Variablen, die im Global-Scope deklariert werden, sind überall im Code verfügbar. Sie befinden sich auf der obersten Ebene, außerhalb von Funktionen oder Code-Blöcken.

```js
// Global-Scope
let money = 3;
const breadPrice = 2;

if (money >= breadPrice) {
  // Hier können wir auf 'money' zugreifen
  console.log(`Ich kaufe das Brot, denn ich habe ${money} Euro zur Verfügung.`);
}
```

### 2. Block-Scope (Innerhalb von {...})

Der Block-Scope ist der Bereich innerhalb von geschweiften Klammern `{...}`. Dazu gehören `if-Anweisungen`, `for-Schleifen` oder andere Code-Blöcke.

- `let` und `const`: Variablen, die mit `let` oder `const` innerhalb eines Blocks deklariert werden, existieren nur in diesem Block. Sobald der Block endet, sind sie nicht mehr zugänglich.
  ```js
  if (money >= breadPrice) {
    // Neuer Block-Scope beginnt hier
    const butterPrice = 3; // Block-Scope
    let milkPrice = 2; // Block-Scope
    let result = butterPrice + milPrice; // Block-Scope
  }
  ```

**Zusammenfassend**

Eine Variable ist nur in dem Scope verfügbar, in dem sie deklariert wurde, und in allen Scopes, die innerhalb davon liegen.

---

## Node.js ES-Module

Module sind eine Art, Code in separate, wiederverwendbare Dateien aufzuteilen. Das hilft uns, unseren Code zu organisieren, ihn sauberer zu halten und ihn in verschiedenen Projekten wiederzuverwenden.

**1. CommonJS(`require /module.exports`)**

**2. ES-Module (ESM)(`export /import`)**.

**👉 Heute konzentrieren wir uns ausschließlich auf ES-Module(ESM)**

---

### Warum und wie verwenden wir ES-Module?

Wir verwenden ES-Module, um eine moderne und standardisierte Methode des Code-Imports und -Exports zu nutzen. Damit Node.js weiß, dass es sich um ES-Module handelt, gibt es zwei Wege:

1. **_`.mjs` Dateiendung:_** Gib deiner Datei die Endung `.mjs` (z.B. `app.mjs`). Node.js erkennt diese automatisch als ES-Modul. Dies ist die empfohlene Methode.

2. `"type": "module"` in `package.json:` Wenn du die Dateiendung `.js` beibehalten möchtest, füge in deiner package.json-Datei das Feld **_`"type": "module"`_** hinzu. Dadurch werden alle .js-Dateien in diesem Projekt als ES-Module behandelt.

```json
// package.json
{
  "name": "projekt",
  "version": "1.0.0",
  "type": "module", // 👈 WICHTIG: Füge diese Zeile hinzu!
  "main": "index.js"
}
```

### Eigene Module erstellen

Um Code aus einer Datei zugänglich zu machen, müssen wir ihn **_exportieren_**. Es gibt zwei Hauptarten von Exports:

**1. Bennante Export(`Named Exports`)**
Benannte Exports eignen sich, um mehrere Funktionen, Variablen oder Klassen aus einer Datei zu exportieren. Jedes Element hat einen eigenen Namen.

- **Einzelner export-Block**

  Du deklarierst deine Elemente und listest sie dann in einem einzigen export-Block am Ende der Datei auf.

  ```js
  function add(number1, number2) {
    return number1 + number2;
  }

  function substract(number1, number2) {
    return number1 - number2;
  }
  export { add, subtract };
  ```

- **Direkter Export**

  Du exportierst jedes Element direkt bei der Deklaration, indem du das export-Keyword davor schreibst.

  ```js
  // ## Mehrere Funktionen exportieren
  export function multipyl(number1, number2) {
    return number1 * number2;
  }

  export function square(number) {
    return number * number;
  }
  ```

### Standart-Export(`Defauld Export`)

Ein Modul kann nur einen einzigen Standard-Export haben. Dieser ist nützlich, wenn die Datei nur eine einzige Hauptfunktionalität bereitstellt. Der Standard-Export hat keinen Namen und wird beim Import beliebig benannt.

```js
// calculator.js
function primNumbers(input) {
  // ... Logik ...
}

// Wir exportieren die Funktion als Standard-Export
export default primNumbers;
```

### Module importieren `import`

#### **1. Import von bennanten Exports**

```js
// app.js
import { add, subtract } from "./math1.js";

console.log(add(5, 3)); // Ausgabe: 8
```

#### **2. Umbenennen von Importen und Exporten**

**1. Umbenennen im Modul (Exportdatei)**

```js
// ## math1.js
...
export { add as sum  };

// ## Importieren im index.js
import {sum} from "math1.js"
console.log(sum(5, 3)); // Ausgabe: 8

```

**2. Umbenennen in der Importdatei**

```js
// ## math1.js
...
export { add  };

// ## Importieren im index.js
import {add as sum} from "math1.js"
console.log(sum(5, 3)); // Ausgabe: 8

```

## Referenz

- [JavaScript-Module](https://www.programiz.com/javascript/modules)
- [JavaScript switch...case-Anweisung](https://www.programiz.com/javascript/switch-statement)

## Aufgabe

- [250917-pbr-scope-esm-Module](https://classroom.github.com/a/a0b3RV3Y)
