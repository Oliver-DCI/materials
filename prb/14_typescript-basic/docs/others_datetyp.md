# Andere Datentypen

### **1. Mehrdimensionale Arrays (Matrix)**

- Typescript verwendet Mehrdimentionale Arrays, um Daten in Tabellen zu organisieren.

**Beispiel:**

- Tabellen
- Spielbrettern
- Mathematische. Berechnungen
- Spiele: **_Tic-Tac-Toe_**

<img src="../assets/array-mehr-dimentional.png" alt="array-mehr-dimentional" style="height:350px">

**Erklärung**

- Der erste Index gibt die Zeile an.
- Der zweite Index gibt die Spalte an.

---

### **2. Array von Union-Typen**

Das Wort "Union" kommt aus der Mengenlehre und heißt auf Deutsch "Vereinigungsmenge". Es hat viel ähnlichkeit mit dem logischen `oder`.

Der Union-Typ wird verwendet, um eine Variable oder einen Parameter so zu definieren, dass er mehrere Typen annehmen kann. Dies ermöglicht den Entwicker, Arrays, Funktionen zu schreiben, die mehrere Datentypen annehmen können. Dadurch wird die Flexibilität und die wiederverwendbarkeit des Codes erhöht.

## <img src="../assets/array-union.png" alt="array-union-typ" style="height:250px">

---

Diese Funktion kann entweder eine Zahl oder ein String akzeptieren und sie soll auch als Ruckgabewert eine Zahl oder ein string zurückgeben.

```ts
function takeValue(value: number | string): number | string => {..}
```

### **3. Array mit Tupeln**

Ein **Tupel** ist ein spezieller Datentyp in TypeScript, der ein Array mit einer **festgelegten Anzahl von Elementen** mit **festgelegten Typen** in einer **festen Reihenfolge** repräsentiert.

- Typescript stellt uns die Arrays-Tupeln zur Verfügung, so dass wir Arrays mit einer festgelegten Struktur erstellen. Hierbei ist auf die Reihenfolge der Elemente zu beachten.

- Ein Tupel ist besonders nützlich, wenn du eine Sammlung von Werten hast, die logisch zusammengehören, aber unterschiedliche Typen haben, z. B. ein Benutzerprofil mit ID, Name und Alter.

**Beispiele**

```ts
// DEfiniere ein Tupel mit den string, number: [string, number]
let people: [string, number][] = [
  ["Jana", 19],
  //...
];

// Erstelle ein Tupeln für diese Daten ( id, firstName, age, isMaried )

let user: [number, string, number, boolean] = [1, "Torsten", 30, true];
console.log(user); // // [ 1, 'Torsten', 30, true ]
```

Man muss hier auf die Reihenfolge und den korrekten Typen achten und auch richtig zuweisen.

### **4. Enums**

Enums in TypeScript sind nützlich, um eine Sammlung von konstanten Werten darzustellen. Man kann die konstanten Werten im Voraus mit Namen auch festlegen, sie sind auch bekant als (**_bennante Liste_**).

**Anwendungsgebiete**

- Farbdefinitionen
- Richtungen
- Rollen
- usw.

```ts
enum Color {
  Red,
  Green,
  Blue,
}
let greenColor: Color = Color.Green;
```

[zurück zur Hauptseite](../README.md)
