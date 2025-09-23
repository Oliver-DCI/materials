## Array Methoden `reduce()`

### `reduce()` - Methode

`reduce()` ist eine der mächtigsten, aber auch komplexesten Array-Methoden in JavaScript. Sie wird verwendet, um ein Array auf einen **einzigen Wert** zu reduzieren. Dieser Wert kann eine **Zahl**, ein **String**, ein **Array** oder ein **Objekt** sein.

Das Grundprinzip von `reduce()` ist einfach: Es läuft durch jedes Element des Arrays und führt eine Funktion aus, die den aktuellen Wert des "Akkumulators" (das ist der Endwert) und das aktuelle Element miteinander verbindet.

**Die Methode** `reduce()` nimmt zwei Argumente:

1. Eine **Callback-Funktion**, die für jedes Element aufgerufen wird.

2. Ein optionaler **Anfangswert** (Initial Value).

#### `reduce()` Array-Methode: Explizit

Sei ein Array aus Zahlen gegeben, unsere Aufgabe ist die Elemente dieses Array zu addieren.

```js
const numbers = [0, 1, 2, 3, 4, 5, 6];
const totalSumme = numbers.reduce((accumulator, currentValue) => {
  return accumulator + element;
}, 0); // 21
```

#### `reduce()` Array-Methode: Implizit

```js
const products = [
  { name: "Hose", price: 25 },
  { name: "Shoes", price: 55 },
  { name: "Hemd", price: 20 },
];

const totalSumme = products.reduce(
  (acc, currentValue) => acc + currentValue.price,
  0
); // 100
```

#### `reduce()` Array-methode: mit einem Anfangswert []

Sei ein Array aus Zahlen gegeben, unsere Aufgabe ist die gerade Zahlen dieses Array zu finden und
als neues Array zurückgeben.

```js
const numbers = [10, 1, 2, 3, 4, 5, 6];
const totalSumme = array.reduce((accumulator, currentValue) => {
  if (currentValue % 2 === 0) {
    accumulator.psuh(currentValue);
  }
  return accumulator;
}, []); //  [2, 4, 6, 10]
```

### `reduce()`

- Man kann mit `reduce` verwenden, um Eigenschaften von Objekten zu **zählen**.

```js
// Wie oft kommt jeder Buchstabe in diesen Namen
const name = "Antonioni";
const nameToArray = name.toLowerCase(); //antonioni

const letterCountReduce = [...nameToArray].reduce((acc, currValue) => {
  acc[currValue] ? ++acc[currValue] : (acc[currValue] = 1);
  return acc;
}, {});
console.log(letterCountReduce); // {a: 1, n: 3, t: 1, o: 2, i:2 }
```

- Abflachen von Arrays
- Gruppieren von Elementen
- Deduplizieren von Array

## Aufgabe

- [250923-prb-more-advanced-array-methods-reduce](https://classroom.github.com/a/pMnhjzx5)

## Referenz

- [MDN- Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [The JavaScript Reduce Method](https://dev.to/sanspanic/the-javascript-reduce-method-3j8l)
