/*
 *-------------------------------------
 * Interfaces
 * -----------------------------------
 */
console.log("####### Interface #########");
// ## wir möchte unsere Objekte typisieren
const user1 = {
    id: "123er55",
    name: "Sandra",
    email: "test@test.de",
    age: 23,
};
console.log(user1);
const user2 = {
    id: "123er23",
    name: "Martha",
    email: "martha@test.de",
    //age: 33
};
console.log(user2);
const employee1 = {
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
const red = [255, 0, 0];
const green = [0, 255, 0];
const blue = [0, 0, 255];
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
