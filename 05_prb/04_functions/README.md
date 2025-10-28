# Functions

## Was sind Funktionen und warum sind sie nützlich?

Funktionen sind ein wesentlicher Bestandteil der Programmierung. Sie sind ein Block von Code, der eine bestimmte Aufgabe ausführt. Sie sind nützlich, weil sie Code wiederverwendbar machen und ihn in kleinere, leichter zu verwaltende Teile aufteilen.

## Definiere eine Funktion in JavaScript

Eine Funktion in JavaScript wird mit dem Schlüsselwort `function` definiert, gefolgt von einem Namen, einer Liste von Parametern in Klammern und einem Block von Code in geschweiften Klammern.

```js
function myFunction() {
  // code block
}
```

## Verwenden Sie eine Funktion in JavaScript

Um eine Funktion in JavaScript zu verwenden, rufen Sie sie einfach auf, indem Sie ihren Namen gefolgt von Klammern verwenden.

```js
myFunction();
```

## Parameter und Argumente in Funktionen

Parameter sind Platzhalter für Werte, die an eine Funktion übergeben werden. Argumente sind die tatsächlichen Werte, die an die Funktion übergeben werden.

```js
function myFunction(parameter1, parameter2) {
  // code block
}

myFunction(argument1, argument2);
```

## Rückgabewerte in Funktionen

Eine Funktion kann einen Wert zurückgeben, der als Rückgabewert bezeichnet wird. Dies wird mit dem Schlüsselwort `return` gefolgt von dem Wert gemacht, den Sie zurückgeben möchten.

```js
function myFunction() {
  return value;
}
```

### Funktion ohne Rückgabewert

Wenn eine Funktion keinen Rückgabewert hat, wird `undefined` zurückgegeben.

```js
function myFunction() {
  // code block
}

console.log(myFunction()); // undefined
```

## Funktion Body und Scope

Der Funktionskörper ist der Block von Code innerhalb einer Funktion. Variablen, die innerhalb einer Funktion deklariert werden, sind nur innerhalb dieser Funktion sichtbar und haben einen Funktionsbereich.

```js
function myFunction() {
  let x = 10;
  console.log(x); // 10
}

console.log(x); // ReferenceError: x is not defined
```

## typeof function

Der `typeof` Operator gibt den Datentyp eines Werts zurück. Wenn der Wert eine Funktion ist, gibt `typeof` den Datentyp `function` zurück.

```js
function myFunction() {
  // code block
}

console.log(typeof myFunction); // function
```
