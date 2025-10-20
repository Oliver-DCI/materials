console.log("hallo");
/**********************************
 * 
 *   Destructurierung von Objekten
 * 
 *****************  */
interface User {
  firstName: string;
  lastName: string;
  age: number;
  isMarried: boolean;
}

const user1: User = {
  firstName: " Thomas",
  lastName: "Müller",
  age: 23,
  isMarried: false,
};
console.log(user1);

// ## Jedes Element/Key dieses Objket ansprechen möchhte, dann verwende ich die Punktnotation(.)
console.log(user1.firstName);
//const firstName = user1.firstName;

const { firstName, lastName } = user1;

console.log("firstName: ", firstName);
console.log("lastName: ", lastName);
console.log("Full-Name: ", firstName, lastName);

const { age } = user1;
console.log("age", age, "und 10 Jahren bin ich", age + 10, "Jahre alt");

/* 
// Json-Format aus dem Body im Potsam
 {
"user": "antonio",
"age": 18
}

// ## Daten aus dem Body holen und in einer Variable speicher zu weiteren Verarbeitung
const user = req.body.user
const age = req.body.age
etc.

// ## mit Desctrukturierung
const {user, age, etc} = req.body
*/

const person = {
  email: "test@tes.de",
  password: "2werfgt1$",
};
const { email, password } = person;
