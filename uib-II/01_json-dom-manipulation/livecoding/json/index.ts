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
