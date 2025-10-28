# Conditional Statements

Conditional Statements sind ein wichtiger Bestandteil der Programmierung. Sie ermöglichen es uns, Entscheidungen zu treffen und Code auszuführen, basierend auf bestimmten Bedingungen. In dieser Lektion werden wir die verschiedenen Arten von Conditional Statements kennenlernen und wie sie in JavaScript verwendet werden.

### If-Statements

Das `if`-Statement ist das einfachste Conditional Statement. Es wird verwendet, um Code auszuführen, wenn eine Bedingung wahr ist. Hier ist ein einfaches Beispiel:

```javascript
const x = 10;

if (x > 5) {
  console.log("x ist größer als 5");
}
```

In diesem Beispiel wird die Nachricht `x ist größer als 5` nur ausgegeben, wenn `x` größer als 5 ist.

### Else-Statements

Manchmal möchten wir auch Code ausführen, wenn die Bedingung nicht wahr ist. Dafür verwenden wir das `else`-Statement. Hier ist ein Beispiel:

```javascript
const x = 3;

if (x > 5) {
  console.log("x ist größer als 5");
} else {
  console.log("x ist nicht größer als 5");
}
```

In diesem Beispiel wird die Nachricht `x ist nicht größer als 5` ausgegeben, da `x` nicht größer als 5 ist.

### Ternary Operator

Der Ternary Operator ist eine verkürzte Version des `if`-Statements. Er wird verwendet, um eine Bedingung in einer einzigen Zeile zu überprüfen. Hier ist ein Beispiel:

```javascript
const x = 10;
const message = x > 5 ? "x ist größer als 5" : "x ist nicht größer als 5";

console.log(message); // Ausgabe: x ist größer als 5
```

In diesem Beispiel wird die Nachricht `x ist größer als 5` in der Variable `message` gespeichert, da `x` größer als 5 ist.

### Else If-Statements

Manchmal möchten wir mehrere Bedingungen überprüfen. Dafür verwenden wir das `else if`-Statement. Hier ist ein Beispiel:

```javascript
const x = 3;

if (x > 5) {
  console.log("x ist größer als 5");
} else if (x < 5) {
  console.log("x ist kleiner als 5");
} else {
  console.log("x ist gleich 5");
}
```

In diesem Beispiel wird die Nachricht `x ist kleiner als 5` ausgegeben, da `x` kleiner als 5 ist.

### Block-Scoping

In JavaScript gibt es verschiedene Arten von Scopes. Ein Scope definiert, wo eine Variable gültig ist. In JavaScript gibt es den globalen Scope, den Funktions-Scope und den Block-Scope.

Block-Scoping bedeutet, dass eine Variable nur innerhalb eines bestimmten Blocks gültig ist. Ein Block ist ein Bereich von Code, der von geschweiften Klammern `{}` umgeben ist. Hier ist ein Beispiel:

```javascript
{
  const x = 10;
  console.log(x); // Ausgabe: 10
}

console.log(x); // Fehler: x ist nicht definiert
```

In diesem Beispiel ist die Variable `x` nur innerhalb des Blocks gültig, in dem sie deklariert wurde. Außerhalb des Blocks ist die Variable nicht definiert.

### Scope mit `let` und `const`

In JavaScript können wir Variablen mit `let` und `const` deklarieren. Variablen, die mit `let` deklariert werden, sind block-scoped, während Variablen, die mit `const` deklariert werden, ebenfalls block-scoped sind, aber nicht neu zugewiesen werden können. Hier ist ein Beispiel:

```javascript
{
  let x = 10;
  x = 20;
  console.log(x); // Ausgabe: 20
}

console.log(x); // Fehler: x ist nicht definiert

{
  const y = 10;
  y = 20; // Fehler: y kann nicht neu zugewiesen werden
  console.log(y);
}

console.log(y); // Fehler: y ist nicht definiert
```

In diesem Beispiel wird die Variable `x` mit `let` deklariert und kann neu zugewiesen werden. Die Variable `y` wird mit `const` deklariert und kann nicht neu zugewiesen werden.

### Scope mit `var`

In JavaScript können wir Variablen auch mit `var` deklarieren. Variablen, die mit `var` deklariert werden, sind nicht block-scoped, sondern function-scoped. Hier ist ein Beispiel:

```javascript
{
  var x = 10;
}

console.log(x); // Ausgabe: 10
```

In diesem Beispiel wird die Variable `x` mit `var` deklariert und ist außerhalb des Blocks gültig, in dem sie deklariert wurde.

## Resources

-[Conditional Statements](https://www.youtube.com/watch?v=IsG4Xd6LlsM&t=146s)
