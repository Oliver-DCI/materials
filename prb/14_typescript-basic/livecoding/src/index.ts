console.log("hallo");

/*
 *----------
 * Variablen
 * ----------
 */
// ## any Typ
let anyVariable; //undefined
anyVariable = 12; // typ Number
anyVariable = "Hallo";

console.log(anyVariable);

//## Simple Datentypen
// ## Variablen Typisieren, Explizite Zuweisung
// ## Wir sollen vermeiden, reserviersten Wörter zu verwenden, wie: while, name, for, if
let price: number = 12;
price = 10.23456;
//price = "hallo", das dürfen nicht machen.
console.log(price);

let myName: string = "Maria";
myName = "Jan";
myName = "David";

console.log(myName);

//### Boolesche Werte
const isAddult: boolean = true;
let isMarried = false;
isMarried = true;

// ## Implizite Zuweisung
let numberVariable = 12;
//numberVariable = "hi";

let stringVariable = "hallo";
stringVariable = "Hello";

// #### Typ Union. #################
// ### Meine Variable kann entweder eine Zahl oder eine String zugewiesen werden.
let mixVariable: string | number = "Hallo";
mixVariable = 10;

/*
 *
 *---------------------
 * Arrays in TypeScript
 * ----------------------
 *
 */

// #### Explizite Deklaration ###################
// ## Beispiel für Strings:
let names: string[] = ["Anja", "Maria", "Christian"];
// names.push(12) // Darf ich nicht, denn mein Array erwartet ein String-Element
names.push("Antonio");

// ## Beispiel für Zahlen:
let ages: number[] = [5, 3, 2];
//number.push("David") // das geht nicht !
ages.push(13, 56, 100);
console.log(ages); //  [ 5, 3, 2, 13, 56, 100 ]

// ### Implizite Deklaration für Arrays  #######
let fruits = ["Banane", "Apfel", "Birne"];
fruits.push("Orange");

let oddNumbers = [1, 3, 5, 11];

// #### Explizite. Deklaration(TS hat die Daten inferiert)
let mixData1 = [100, "hola"];
console.log("\nmixData1", mixData1);

// ###
let mixData: (string | number)[] = [];
mixData.push(12, "hello");
console.log("mixData", mixData);

// ##### Tupel
let person: [string, number] = ["Maya", 21];
person = ["Ros", 33];

/*
 *
 *---------------------
 * Funkionen in TypeScript
 * ----------------------
 *
 */

console.log("\n######## Funkionen in TypeScript.  ##########");

function sayHello(username: string): void {
  console.log("Hallo", username);
}
sayHello("Velina");
sayHello("Oli");

/*
 *
 * @function(a,b)
 */

function addNumbers(value1: number, value2: number): number {
  /*  let result: number = value1 + value2;
  return result; */
  return value1 + value2;
}
let result: number = addNumbers(1, 2);
console.log("result:", result * 10);

/*
 *
 * Arrow function(a,b)
 *
 */

// ## Explizite arrow Funktion
const addStrings = (str1: string, str2: string): string => {
  return str1 + str2;
};
console.log(addStrings("he", "llo"));

//### Implizite arrow Funktion
const addStringsShort = (str1: string, str2: string): string => str1 + str2;
console.log(addStringsShort("hallo", "ooooooo"));
