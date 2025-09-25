## Interface vs. Type in TypeScript

Interfaces und Typen in TypeScript dienen der **Strukturierung von Daten** und der Typüberprüfung. Sie helfen, den Code sicherer und lesbarer zu machen, indem sie festlegen, welche Eigenschaften ein Objekt haben soll und welchen Datentyp diese Eigenschaften haben.

### **1. Interface-(Schnittstelle)**

Ein **Interface** legt die **Form eines Objekts** fest. Also, welche **Eigenschaften** ein Objekt haben muss und welchen **Datentyp** diese haben. Ein Interface beschreibt quasi einen "Vertrag", den ein Objekt erfüllen muss, wenn es als dieses Interface deklariert wird.

Es ist so wie eine Vorlage (**Schablone**), wie die Struktur eines Objektes sein soll, das man es später für die Erstellung neuen Objekte oder Klassen verwenden soll.

- **`Deklaration`:** Ein Interface beschreibt nur die Form eines Objekts, implementiert aber keine Logik.
- **`Erweiterung`:** Ein Interface kann von anderen Interfaces erben.
- **`Verwendung`:** Kann als Typ für Objekte, Klassen oder Funktionen genutzt werden.

**Syntax**

```ts
interface NameOfInterface {
  property1: type;
  property2: type;
}
```

**Anwendungsbeispiel**
Stell dir vor, du hast eine App, die die Benutzerprofile anzeigt. Du kannst ein Interface User definieren, um sicherzustellen, dass jedes Benutzerobjekt die gleichen Eigenschaften wie `id`, `name` und `email` hat.

```ts
interface User {
  id: number
  name: string;
  email: string;
}

// ## Objekt, welche  das Interface erfüllen soll.
const user1: User = {
  id: 1023
  name: "Dieter",
  email: "test@test.de",
};

console.log(user1); // Ausgabe { id: 1023, name: 'Max', age: 25}
```

#### **1.1 Erweiterung von Interfaces**

Interfaces können von anderen Interfaces erben, um die Wiederverwendbarkeit und Erweiterbarkeit von Code zu verbessern.

```ts
interface Person {
  name: string;
  age: number;
}

interface Greetable extends Person {
  greet(): string;
}

// ## Objekt, welches  das Interface erfüllen soll.
const person1: Greetable = {
  name: "Gustav",
  age: 25,
  greet: function (): string {
    return `Hallo, ich bin ${this.name}!`;
  },
};
console.log(person1); // Ausgabe { name: 'Gustav', age: 25, function...}
console.log(person1.greet()); // Ausgabe: Hallo, ich bin Gustav!
```

### **2.Typen - (Types)**

Ein **`Type`**(Typ-Alias) in TypeScript ist ein Alias für einen bestehenden Datentyp. Es kann verwendet werden, um komplexe Typen zu definieren, der an verschiedenen Stellen in deinem Code wiederverwendet werden kann.

- **`Deklaration`:** Ein Type wird mit dem Schüsselwort `type` gefolgt vom **Alias-Namen** und der Typedefinition erstellt.
- **`Wiederverwendbarkeit`:** Einmal definiert, kannst du den **Typ-Alias** überall dort verwenden, wo du einen **Typ** benötigst – für **Variablen**, **Funktionsparameter**, Rückgabewerte oder als Teil anderer Typen.

- **`Verwendung`:** Kann als Typ für Variablen, Funktionen oder Objekte genutzt werden.

#### **2.1 Wofür werden Typen verwendet?**

- **Typ-Aliase (Type Aliases):** Um einen neuen Namen für einen bestehenden Typ zu erstellen. Das kann die Lesbarkeit von komplexen Typen wie Unions oder Intersections verbessern.

- **Union-Typen (|):** Um anzugeben, dass eine Variable einen von mehreren möglichen Typen haben kann.

- **Intersection-Typen (&):** Um die Eigenschaften von mehreren Typen zu einem neuen Typ zu kombinieren und erweitern.

- **Generische Typen:** Typen können wie Interafesc auch generischen Typen verwendet werden.

#### **2.2 Eigene Typen mit `type`**

```ts
// Type deklarieren
type Person = {
  name: string;
  age: number;
};
const person2: Person = { name: "Nora", age: 30 };
console.log(person2); // Ausgabe { name: 'Nora', age: 30}
```

#### **2.3 Erweitere von Typen**

```ts
type Student = Person & {
  studentId: string | number;
};

const student1: Student = {
  name: "Tobi",
  age: 20,
  studentId: "advgrt678990101",
};
console.log(student1); // Ausgabe { name: "Tobi", age: 20, studentId: "advgrt678990101"}
```

👉 Hier verlangt student, dass jedes Objekt `name` (**string**), `age` und (**number**) und `studentId` (**string | number**) haben muss.

### **2.3. Omit**

Mit `Omit` in TypeScript können Eigenschaften aus einem Typ entfernt werden, um einen neuen Typ zu erstellen, der alle anderen Eigenschaften enthält.

```typescript
interface User {
  email: string;
  password: string;
  userName: string;
  lastname: string;
  firstName: string;
  age: number;
}

type UserWithoutAgeAndEmail = Omit<User, "age" | "email">;

const user2: Omit<User, "age" | "email"> = {
  password: "123456",
  userName: "Pet",
  lastname: "Müller",
  firstName: "Petra",
};
```

#### Vergleich: Interface vs. Type in TypeScript

| Merkmal             | **Interface**                                                                       | **Type**                                                                        |                                        |
| ------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------- |
| **Erweiterbarkeit** | Kann mit `extends` erweitert werden. Klassen können `implements` nutzen.            | Kann mit **Intersection** (`&`) kombiniert/erweitert werden.                    |                                        |
| **Kombination**     | Kann mehrere Interfaces mit `extends` kombinieren.                                  | Kann **Union** (\`                                                              | `) und **Intersection** (`&\`) nutzen. |
| **Neu definierbar** | Mehrfach definierbar,=> wird automatisch **zusammengeführt** (Declaration Merging). | Nicht mehrfach definierbar, => erneute Deklaration führt zu einem **Fehler**.   |                                        |
| **Einsatzgebiet**   | Ideal für **Objektstrukturen** (z. B. Datenmodelle, Klassen-Contracts).             | Flexibel: nutzbar für **Primitive, Unions, Tuples, Funktionen** usw.            |                                        |
| **Lesbarkeit**      | Eher bei **Klassen** und **API-Definitionen** üblich.                               | Eher für **kleine, flexible Typen** und **fortgeschrittene Typ-Kombinationen**. |                                        |

---

👉 **Interfaces** = gut für **Objekte & Klassen** (wie Baupläne für Daten).
👉 **Types** = flexibler, wenn man **Union**, **Tuple**, **Primitives** oder **komplizierte Kombinationen** braucht.

### **3.Klassen in Typescript**

[mehr darüber lesen](./docs/class.md)

## Aufgaben

- [250925-pbr-interface-types-class](https://classroom.github.com/a/RYCFShdU)

## Referenz

- [ts docs](https://www.typescriptlang.org/)
- [CodeCampus](https://www.codercampus.de/posts/typescript-tutorial-deutsch-vuejsseminar)
