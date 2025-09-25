/*
 *-------------------------------------
 * Interfaces
 * -----------------------------------
 */
console.log("####### Interface #########");

interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
}

// ## wir möchte unsere Objekte typisieren

const user1: User = {
  id: "123er55",
  name: "Sandra",
  email: "test@test.de",
  age: 23,
};

console.log(user1);

const user2: User = {
  id: "123er23",
  name: "Martha",
  email: "martha@test.de",
  //age: 33
};
console.log(user2);

//#### Interface wird zum Employee erweitert.
interface Employee extends User {
  company: string;
  userId?: string;
}

const employee1: Employee = {
  id: "1001",
  name: "David",
  email: "david-dci@dci.com",
  company: "DCI",
  userId: "123245",
};
console.log(employee1);

/*
 *-------------------------------------
 * Typen
 * -----------------------------------
 */
console.log("####### Typen #########");

type ID = number | string;
type Person2 = {
  id: number | string;
  name: string;
};

type Employee2 = Person2 & {
  company: string;
  userId: number | string;
};

// ## Das bedeutet, dass mein RGBColors auf jeden Fall aus drei Zahlen bestehen muss

type RGBColors = [number, number, number];
const red: RGBColors = [255, 0, 0];
const green: RGBColors = [0, 255, 0];
const blue: RGBColors = [0, 0, 255];

// ## Severstatus anzeigen lassen

/*
 *-------------------------------------
 * Class
 * -----------------------------------
 */
import { Animal, Dog } from "./class.js";
console.log("####### class  #########");

// ## wir müssen eine Instanz der Klasse Animal aufrufen new

const remi = new Animal("Remi", "Hund");
console.log(remi); // Animal { name: 'Remi', species: 'Hund' }
console.log(remi.getInfo());

const mimi = new Animal("Mimi", "Kater");
console.log(mimi); // Animal { name: 'Mimi', species: 'Katze' }
console.log(mimi.getInfo());

// ### Class Dog
console.log("\n");

const bobby = new Dog("Bobby");
console.log(bobby);
console.log(bobby.info());
