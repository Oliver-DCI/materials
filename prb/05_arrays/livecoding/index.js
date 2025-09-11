/*
 * --------------------------------
 *  Arrays:
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 * Sandra hat den Index = 0
 * David hat den Index 1
 */
const numbers = [1, 4, 5, 7, 10, -11];
let namen = [
  "Sandra",
  "David",
  "Oliver",
  "Stine",
  "Velina",
  "Isabelle",
  "Virginia",
];

const mixData = ["Oliver", 1, { name: "Marcus" }, [1, 2]];

const fruits = ["🍒", "🍓", "🍅", "🍌", "🍐"];

/*
 * --------------------------------
 *  Index & Länge eines Arrays
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 */

const velina = namen[4]; // Ausgabe Velina
console.log("IndexOfArray: ", velina);
const isabelle = namen[5]; // Ausgabe Isabelle
console.log("IndexOfName:", isabelle);

//##### Index  von dem ertsten und letzen Element
console.log("Länge des Arrays:", namen.length); // 7

console.log("IndexOfLatsNameFind:", namen[0]); // erstes Element eines Arrays

console.log("IndexOfLatsNameFind:", namen[namen.length - 1]); // letztes Element eines Arrays

/*
 * --------------------------------
 *  Arrays Methoden
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 */

//### pop()
console.log("\n########## pop() ###########");

console.log("Original-fruits-array: ", fruits); //'🍒', '🍓', '🍅', '🍌', '🍐

const birne = fruits.pop(); //'🍐
fruits.pop(), console.log("Nachdem-1.-pop(): ", fruits); // '🍒', '🍓', '🍅', '🍌',
fruits.pop(), console.log("Nachdem-2-pop(): ", fruits); // '🍒', '🍓', '🍅'

//### Push()
console.log("\n########## push() ###########");

console.log("aktuelle-fruits:", fruits); //[ '🍒', '🍓']
fruits.push("🍌");
console.log("fruits-nachdem-push:", fruits); //[ '🍒', '🍓', '🍌' ]
fruits.push(3);
console.log("fruits-nachdem-2.-push:", fruits); //[ '🍒', '🍓', '🍌', 3 ]

//#### splice
console.log("\n####### splice () ##########");

console.log("original-numbers", numbers); //[ 1, 4, 5, 7, 10, -11 ]

numbers.splice(0, 2); //
console.log("1.-splice", numbers); // [ 5  7, 10, -11 ], die 1 und 4 wurden entfernt

numbers.splice(1, 3); // ab dem Index 1 wird 3 Elemente aus dem Array entfernt
console.log("2.Splice()", numbers); // // [  5 ]

/*
*
//#####. Includes
*
*/
console.log("\n####### includes() ##########");

numbers.push(4, 9, 12);
console.log("aktuelle-Array:", numbers);
let isIncluded10 = numbers.includes(10);
console.log(isIncluded10); // false

//### 2. Bsp
let isIncluded5 = numbers.includes(5);
console.log(isIncluded5); // true

//### 3. Bsp
let isIncludedVirginia = namen.includes("Virginia"); // true
console.log(isIncludedVirginia); //true

/*
*
//##### concat()
*. array1.concat(array2)
*/

console.log("\n####### concat() ##########");
let vorname = ["Antonio"];
let nachname = ["champi"];

const person = vorname.concat(nachname);
console.log(person); // [ 'Antonio', 'champi' ]

//#### 2. Bsp mit Spread-Operator
const person2 = [...vorname, ...nachname];
console.log(person2); //// [ 'Antonio', 'champi' ]

/*
*
//##### split()
*. aus einem String zu Array
* split(" ")
*/

console.log("\n####### split() ##########");

const msg = "So ist das Leben";
const msgToArray = msg.split("");
console.log("msgToArray", msgToArray); /* msgToArray [
  'S', 'o', ' ', 'i',
  's', 't', ' ', 'd',
  'a', 's', ' ', 'L',
  'e', 'b', 'e', 'n'
]*/

const datum = "11/09/2025";
const datumToArray = datum.split("/");
console.log(datumToArray); // [ '11', '09', '2025' ]

/*
*
//##### join(), at(), indexOf()
*
*/
