//console.log("hallo bun!");
//import data from "./data.json"; with {type: "json"}  //nur IN JavaScript

import data from "./data.json";

//console.log(data);// Ausgabe, ganze JSON-Datei
console.log(data[0]); // Ausgabe ertes Array-Element

// ##  für den verschachteten Datensatz
interface Person {
  name: string;
  age: number;
  hobbies: string[]; // Das ist ein Array von Strings
  address: Address;
}

interface Address {
  street: string;
  zip: number;
  nr: number;
}

// persons Variable müssen wir auf jeden Fall typisieren
// typ-Assertion
const persons: Person[] = data as Person[];
console.log("first-Array:", persons[0].address.street);

//============= Aufgaben. ==================
/* ------------------------
 * Aufgabe: Erstelle  ein Array von Strings, das den Namen jeder Person zurückgibt
 * --------------------------- */
const names: string[] = persons.map((person: Person) => {
  return person.name;
});
console.log("List-of-Names: ", names);

/* -------------------------------------
 * Aufgabe: Finde alle Personen, die über 25 Jahre alt sind.
 * ------------------------------------------------------*/
const old: Person[] = persons.filter((person: Person) => person.age > 25);

console.log("Personen über 25:", old);

/* -------------------------------------
 * Aufgabe: Berechne  das Gesamtalter aller Personen und berechne der Durchschnitt davon.
 * ------------------------------------------------------*/
/* let alter: number = 0;
let durchschnitt: number = 0;
let count: number = 0;

persons.forEach((person: Person) => {
  alter += person.age;
  count++;
});
console.log("Gesamtalter:", alter);
console.log("Durchschnitt:", (alter / count).toFixed(0)); */

const ageAverage: number = persons.reduce(
  (acc: number, currValue: Person) => acc + currValue.age,
  0
);
// 0 + 18
// 18 + 28
// 46 + 18
// 64
const result: number = Math.ceil(ageAverage / persons.length);
console.log("ageAverage:", result);
