## Datentypen

Typescript erkennt folgenden Werte:

### 1. Primitive Datentypen

- `string`: "Gustav"
- `number` : 123
- `null` : null,
- `undefined`: undefined
- `boolean`: true | false

- `bigint`: 123n
- `symbol`: Symbol("Mark")

**Anmerkung** Falls eine Variable keinen Anfangswert hat, versucht Typescript sie als Typ `any` zu betrachten.

<img src="../assets/typ-any.png" alt="typ-anay" style="height:200px">

### 2. Variablen in Typescript

In TypeScript können Variablen auf verschiedene Arten deklariert werden. Jede Methode hat ihre Vorteile, aber die **explizite Typisierung** ist der Schlüssel zur Typensicherheit.

#### **2.1 Explizite vs. Implizite Typisierung**

##### **1. Explizite Typisierung**

Bei dieser Methode gibst du den Datentyp direkt bei der Deklaration an. Dies ist der empfohlene Ansatz, um häufige Fehler zu vermeiden und die volle Kraft von TypeScript zu nutzen.

```ts
 let einstring: string = "Gustav";
 let einNumber: number = 12;
 let einBoolean: boolean true;
```

##### **2. Implizite Typisierung**

Wenn du eine Variable deklarierst und ihr sofort einen Wert zuweist, kann TypeScript den Typ automatisch ableiten. Das ist praktisch, aber weniger explizit.

```ts
let name = "Pepe"; //string
let age = 18; // number
let isEven: boolean = true; // boolean
```

### **3. Arrays in TypeScript**

Auch Arrays müssen typisiert werden. Das stellt sicher, dass alle Elemente im Array vom gleichen Typ sind. Es gibt zwei Hauptmethoden:

#### **3.1. Syntax mit Klammern []**

Diese Methode ist am gängigsten und am besten lesbar. Du gibst den Typ der Elemente an, gefolgt von `[]`

```ts
let myStringArray: string[] = ["Hi", "Hallo", "Hola"];
let mynumberArray: number[] = [-1, 5, 10];
```

### **3.2 Typinferenz bei Arrays**

Wenn du das Array direkt bei der Deklaration mit Werten initialisierst, kann TypeScript den Typ der Elemente ableiten.

```ts
let myStringArray: = ["Hi", "Hallo", "Hola"]; // TS erkennt string[]
let mynumberArray:  = [-1, 5, 10]; // TS erkennt number[]
```

### **3.3 Lege ein neues Array an**

1. **Wähle einen Namen** für deine Variable und Weise ihr einen Typ zu

   ```ts
   let myNumbers: number[] = [];
   let myNames: string[] = [];
   ```

2. **Füge Elemente hinzu**

   ```ts
   myNumbers.push(6);
   myNumbers.push(4);

   myNames.push("Markus");
   myNames.push("Sandra");
   ```

### **3.4 Beste Praxis**

Durch die konsequente Verwendung von expliziter Typisierung bei der Deklaration und Initialisierung von Variablen nutzt du die Typensicherheit von TypeScript optimal. Es macht deinen Code nicht nur sicherer, sondern auch für andere Entwickler sofort verständlich.

<img src="../assets/arrays.png" alt="arrays" style="height:200px">

## **4. Spezielle Datentypen**

### **4.1 Tuple**

Ein Tuple ist wie ein Array, aber mit einer festen Anzahl von Elementen, deren Typen an festen Positionen bekannt sind. Es ist nützlich, wenn du ein Paar oder eine kurze Liste von Werten mit unterschiedlichen Typen speichern willst.

```ts
let person: [string, number] = ["Maya", 21];
```

### **4.2 Union Type (Vereinigunstyp)**

Ein Union Type erlaubt einer Variable, einen von mehreren Typen anzunehmen. Du kannst einen Wert festlegen, der entweder ein `string` oder eine `number` sein kann.

```ts
let value: string | number;
value = "ok";
value = 1;
```

### **4.3 Spezielle Typen**

- **`any`:** Der `any`-Typ ist der Joker. Er erlaubt jeder Variable, jeden beliebigen Wert anzunehmen und schaltet die Typüberprüfung ab. Das ist nützlich für die Migration von JavaScript zu TypeScript, sollte aber sparsam verwendet werden.

- **`void`:** Der `void`-Typ wird typischerweise für Funktionen verwendet, die nichts zurückgeben.

- **`never`:** Der `never`-Typ repräsentiert Werte, die niemals auftreten können. Dies wird oft für Funktionen verwendet, die eine Endlosschleife haben oder immer einen Fehler werfen.

#### **Array mit Objekten**

**1. Array Typ des Objekts definieren**

Zuerst definierst du den Typ der Objekte, die dein Array enthalten soll. In deinem Beispiel ist das ein Objekt mit den Eigenschaften **firstname** (ein `string`), **lastname** (ein `string`) und `age` (eine `number`). Die Syntax dafür ist `{ firstName: string; lastName: string; age: number }`.

**2. Array Deklarieren**

Jetzt deklarierst du das Array, indem du den Objekttyp gefolgt von eckigen Klammern `[]` angibst. Das signalisiert TypeScript, dass es sich um ein Array handelt, das nur Objekte dieses bestimmten Typs speichern kann.

```ts
let people: { firstName: string; lastName: string; age: number }[] = [];
```

**3. Objekte erstellen und hinzufügen**

```ts
let people: { firstName: string; lastName: string; age: number }[] = []

let person1 =  { firstName: "Maria", lastName: "Milker", age: 25 },
let person2 = { firstName: "Maik", lastName: "Müller", age: 35 };
let person3 =  { firstName: "Thomas", lastName: "Moll", age: 21 },

people.push(person1, person2);
people.push(person3);

console.log("object: ", people);
```

## Übung

1. Erstelle ein Array von Zahlen und Strings
2. Füge neue Item hin.
3. für die folgenden Arrays verwende die Array-Methoden für deine Lösung:

   - **Verwende map()**: Eingabe :`["banane", "apfel", "orange", "mango"]`; Ausgabe: `["Banane", "Apfel", "Orange", "Mango"]`
   - **Verwende filter()** Eingabe : `[1, 2, 5, 8, 12, 15, 17]`; Ausgabe: ` [1, 5, 15,  17]`;

4. In dem Objekt in (3.5) finde die Person, die jünger als 18 Jahre ist.

[zurück zur Hauptseite](../README.md)
