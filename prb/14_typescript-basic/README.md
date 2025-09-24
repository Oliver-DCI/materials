# TypeScript

## **Lernziele 🎯**

- **Verstehen:** warum ist TypeScript so wichtig?, Lerne seine Vorteile gegenüber herkömmlichem Javascript kennen.
- **Lernen:** Eigne dir die Grundlagen von TypeScript an.
- **Anwenden:** Setze TypeScript in alltäglichen Aufgaben ein, um die Theorie in die Praxis umzusetzen.

## **1. Einführung: Von Javascript zu TypeScript**

### **1.1 Grundlagen**

TypeScript ist eine Programmiersprache, die auf JavaScript basiert. Sie ist eine von Microsoft entwickelte Open-Source-Sprache. TypeScript ist eine typisierte Sprache, was bedeutet, dass sie Typen für Variablen und Funktionen verwendet. Dies hilft Entwicklern, Fehler frühzeitig zu erkennen und die Codequalität zu verbessern.

### **1.2 Unterschiede zwischen JavaScript und TypeScript**

- **Typisierung:** TypeScript verwendet Typen, um sicherzustellen, dass Variablen und Funktionen korrekt verwendet werden. JavaScript ist untypisiert, was bedeutet, dass Typen nicht explizit definiert werden müssen.

- **Kompilierung:** TypeScript muss in JavaScript transpiliert werden, bevor es ausgeführt werden kann. JavaScript wird direkt im Browser oder in Node.js ausgeführt.

- **Typescript** ist statisch typisiert, Javascript ist dynamisch typisiert.

### **1.3 Installation und Konfiguration von TypeScript**

- **Installation** Lerne, wie du Typescript mit `npm` installierst.
- **Konfiguration** Richte deine `tsconfig.json`-Datei ein, die das Herz deines Projekts dient.
- **Dein erstes Programm:** Schreibe und teste dein erstes TypeScript-Programm.
- **Transpilierung** Verstehe, wie TypeScript-Code in normales JavaScript umgewandelt wird, damit es vom Browser ausgeführt werden kann.

[Mehr darüber lesen](./docs/install.md)

## **2. Grundlagen von TypeScript**

### **2.1 Primitive Datentypen in TypeScript**

TypeScript erkennt die gleichen primitiven Datentypen wie JavaScript, fügt aber eine Typ-Definitionsebene hinzu, um deinen Code sicherer zu machen. Das bedeutet, du gibst explizit an, welchen Typ eine Variable haben soll.

**Tabelle der wichtigsten primitiven Datentypen in TypeScript**

| Datentyp      | Beschreibung                                               | Beispiel                                                  |
| ------------- | ---------------------------------------------------------- | --------------------------------------------------------- |
| **string**    | Für Texte, Zeichenketten                                   | `let name: string = "Gustav";`                            |
| **number**    | Für ganze Zahlen und Dezimalzahlen                         | `let age: number = 25;` <br> `let pi: number = 3.141516;` |
| **boolean**   | Für Wahrheitswerte `true` oder `false`                     | `let isActive: boolean = true;`                           |
| **null**      | Steht für einen **absichtlich leeren Wert**                | `let data: string \| null = null;`                        |
| **undefined** | Steht für einen **nicht zugewiesenen Wert**                | `let status: undefined;`                                  |
| **bigint**    | Für **sehr große Ganzzahlen**, größer als `number`         | `let veryBigNumber: bigint = 12345678901234567890n;`      |
| **symbol**    | Für **eindeutige, anonyme Werte**, oft als Objektschlüssel | `let uniqueId: symbol = Symbol("Maki");`                  |

---

Durch die explizite Zuweisung dieser Typen (: `string`, : `number` usw.) verhindert TypeScript, dass du versehentlich den falschen Wert zuweist, was viele Fehler im Voraus abfängt.

[Mehr zum Lesen](./docs/daten-Typen.md)

### **2.2 Arrays in TypeScript**

Arrays sind geordnete Listen von Werten. In TypeScript ist es wichtig, den Typ der Elemente im Array festzulegen, um die Typensicherheit zu gewährleisten.

Es gibt zwei Hauptmethoden, um Arrays typisieren.

1. **Explizite Typisierung:** Du gibst den Datentyp der Elemente direkt an, gefolgt von eckigen Klammern `[]`. Dies ist die gängigste und klarste Methode.

   ```ts
   // ## Beispiel für Strings:
   let names: string[] = ["Anja", "Maria", "Christian"];

   // ## Beispiel für Zahlen:
   let ages: number[] = [5, 3, 2];
   ```

2. **Generische Typisierung:** Du verwendest die generische Syntax `Array<Typ>`. Dies ist eine alternative und manchmal flexiblere Methode, die das gleiche Ergebnis liefert.

   ```ts
   // ## Beispiel für Strings:
   let names: Array<string> = ["Anja", "Maria", "Christian"];

   // ## Beispiel für Zahlen:
   let ages: Array<number> = [5, 3, 2];
   ```

<img src="./assets/arrays-bsp.png" alt="bsp-Arrays" style="height:200px">

[Mehr darüber lesen](./docs/daten-Typen.md)

**2.3 Andere Datentypen**

- Mehrdimentionale Arrays
- Union-typ
- Array mit Generics
- array mit Tupekn
- usw.

[Mehr darüber lesen](./docs/others_datetyp.md)

## **3. Funktionen in TypeScript**

Funktionen sind in sowohl JavaScript als auch TypeScript von großer Bedeutung. Die Syntax ist nahezu identisch, jedoch gibt es einige wesentliche Unterschiede in TypeScript:

- **Die Parameter** einer Funktion in Typescript müssen typisiert werden, um Eingabefehler zu vermeiden.
- Die Fuktionen in Typescript müssen eine Rückgabetyp bereits bekommen.

**Beispiele:**

<img src="./assets/function-bsp.png" alt="function-bsp" style="height:200px">

[Mehr darüber lesen](./docs/functionen.md)

## Übungsaufgabe
https://classroom.github.com/a/SOVHrCBJ
- [250924-prb-ts-variables-function](https://classroom.github.com/a/SOVHrCBJ)

## Referenz

- [Node.js Handbuch (FreeCodeCamp)](https://www.freecodecamp.org/news/the-definitive-node-js-handbook-6912378afc6e/)  
  → Kostenloser Textkurs, sehr umfassend (empfohlen!).

- [Offizielle TypeScript Dokumentation – Einführung](https://www.typescriptlang.org/docs/handbook/intro.html)

- [TypeScript Crash Course – Traversy Media (YouTube)](https://www.youtube.com/watch?v=BCg4U1FzODs)
- [NPM - concurrently](https://www.npmjs.com/package/concurrently)
- [NPM- ts-node ](https://www.npmjs.com/package/ts-node)

- [TypeScript in 4 Minuten](https://www.youtube.com/watch?v=ouzj1nHx2pg)
