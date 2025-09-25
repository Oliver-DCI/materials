## **Klassen in Typescript**

Eine Klasse ist wie ein **Bauplan** oder eine **Vorlage**. um Objekte zu erstellen. Sie definiert die Struktur, also welche Eigenschaften **(Daten)** und **Methoden** (Funktionen) ein Objekt haben wird. Du erzeugst eine Instanz einer Klasse mit dem Schlüsselwort new.

#### **3.1 Klassen-Grundlagen**

```ts
// ## Definition einer Basisklasse
class Animal {
  name: string;
  species: string;

  // ## Konstructor
  // ## Basis-Methoden
}
```

### **3.2 Der Konstruktor**.

Der **Konstruktor** ist eine spezielle Methode, die ausgeführt wird, wenn ein neues Objekt erstellt wird. Er dient dazu, die Eigenschaften des Objekts zu initialisieren. Die Parameter, die du an `new` übergibst, werden an den Konstruktor weitergegeben.

```ts
class Animal {
  name: string;
  speicies: string;

  //## 3.2 Der Konstruktor  wird beim Erstellen eines neuen Objekts aufgerufen
  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  // ## Basis-Methode einer Klasse
  // ## Liefert die allgemeinen Details des Objekts

  getDetails(): string {
    return `Hallo, mein Name ist ${this.name} und ich bin ein ${this.species} `;
  }
  // ### Methode
  move(distance: number): void {
    console.log(`${this.name} bewegt sich ${distance}m/h.`);
  }
}
const coco = new Pet("Coco", "Hund"); // Animal {name: "coco": species: "hund"}
console.log(coco.getDetail()); // Hallo, mein Name ist Coco und ich bin ein Hund
```

### **3.3 Vererbung**

**Vererbung** ermöglicht es, eine neue Klasse **(Unterklasse)** von einer bestehenden Klasse **(Basis- oder Oberklasse)** abzuleiten. Die Unterklasse erbt alle öffentlichen und geschützten Eigenschaften und Methoden der Oberklasse und kann eigene hinzufügen oder die geerbten überschreiben.

- Wiederverwendung mit `super()`für den **Konstruktor**
- Wiederverwendung mit `super().methode()`für die **Methode**

```ts
import { Animal } from "./Pet";

class Cat extends Animal {
  constructor(name: string,) {
    super(name, "Katze"); // super() ruft den Konstruktor der Oberklasse auf
  }
  getInfo:():string {
    return super.getDetails();
  }
  // Eigene Methode
  bark(): void {
    console.log(`${this.name} bellt: Miauuuuu!`);

  }
}

const bamban = new Dog("Bamban", "Katze");
console.log(bamban); //
bamban.bark(); // !
```

## Referenz

- [MDN-Klassen](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Classes)
- [Documnetation Classes- Typescript](https://www.typescriptlang.org/docs/handbook/2/classes.html)
