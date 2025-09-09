//✅❌✍️✏️👉
/* ##############################

# Variablen in JavaScript
##############################

=> Mit `let` kann ich einer Variablen später neue Werte zuweisen.
=> Mit `const` ist der Wert nach der Zuweisung fest (nicht veränderbar).
*/
console.log("\n##### Variablen & Datentypen  #####");

// Variablen festlegen / deklarieren
let value; // noch ohne Wert (undefined)
(value = null), //Wert ist null
  // Variable mit Werten überschreiben
  (value = 12);
value = 20;
value = "test"; // String
console.log(value);

value = false; // Boolean
console.log("Value:", value); // Ausgabe false

/*
 *--------------------------------
 *   Variablen mit const
 *--------------------------------
 */
const PI = 3.141516;
const PORT = 3000;
console.log("PI:", PI);

/*
 *--------------------------------
 *   Operatoren: +, -, ==, !=, %, <, <, ===, !==
 *--------------------------------
 */

/*
 *--------------------------------
 *   Datentypen in JavaScript
 *--------------------------------
 *   - Number
 *   - String
 *   - Boolean
 *   - null
 *   - Object
 *   - undefined
 */
const variableNumber = 12; // z. B. 12, -12, 12.5
const variableString = "was123"; // jeder Text in Anführungszeichen
const variableBoolean = false; // true oder false

/*
 *--------------------------------
 *   IF-Anweisung
 *--------------------------------
 * =>  Wir prüfen, ob eine Zahl gerade oder ungerade ist.
 * - % (Modulo) gibt den Rest einer Division zurück
 * - Wenn Rest 0 => Zahl ist gerade
 * - Wenn Rest 1 => Zahl ist ungerade
 */

console.log("\n#####. If - else #####");

let tempEven = 2;

if (tempEven % 2 === 0) {
  console.log(`Die Zahl ${tempEven} ist gerade`);
} else {
  console.log("Die Zahl ist ungerade");
}

let tempOdd = 3;

if (tempOdd % 2 === 1) {
  console.log(`Die Zahl ${tempOdd} ist ungerade`);
} else {
  console.log("Die Zahl ist gerade");
}

console.log("\n##### Typeof #####");

/* 
*--------------------------------
*   typeof – Typ prüfen
*--------------------------------
=> typeof gibt den Typ einer Variable zurück
*/
let input = "Hello world!"; // string und Ausgabe Hello Word

if (typeof input === "number") {
  console.log("Der Input ist eine Zahl");
} else if (typeof input === "boolean") {
  console.log("Der Input ist ein Boolean");
} else {
  console.log("Der Input ist ein String");
}

console.log("\n##### Funktionen #####");

/*
 * --------------------------------
 *   Funktionen
 * --------------------------------
 * - Funktionsname :=> checkInput
 * - Parameter/Argument :=> Eingaben, die die Funktion Bekommt
 * - Bedingung :=> Logik, if (typeof input === "number")
 * - Rücgabe(return) :=>
 *
 * => Arrow Function (=>, Pfeil)
 */

const checkInput = (input) => {
  //Hier wird geprüft, ob die Parameter eine Zahl
  if (typeof input === "number") {
    //return "=> Input ist eine Zahl: ";
    console.log("=> Input ist eine Zahl: ");
    // Hier wird geprüft, ob die Parameter einen Boolean-Wert hat
  } else if (typeof input === "boolean") {
    //console.log("=> Input ist ein Boolean: ");
  } else {
    // Das ist das letzte Ergebnis
    console.log("=> Input ist ein String: ");
  }
};

// Funktion testen und ihr einen Argument
checkInput(123); // Ausgabe, Sumber
checkInput("Hello"); // Ausgabe, String
checkInput(true); // Ausgabe, Boolean

function checkInput2(input) {
  //Hier wird geprüft, ob die Parameter eine Zahl
  if (typeof input === "number") {
    return "=> Input ist eine Zahl: ";
    // Hier wird geprüft, ob die Parameter einen Boolean-Wert hat
  } else if (typeof input === "boolean") {
    return "=> Input ist ein Boolean: ";
  } else {
    // Das ist das letzte Ergebnis
    return "=> Input ist ein String: ";
  }
}

/* const addArrow = (number1, number2) => {
  return number1 + number2;
}; */
const addArrow = (number1, number2) => number1 + number2;

function add(number1, number2) {
  return number1 + number2;
}

const sub = (number1, number2) => number1 - number2;

console.log("addArrow: ", addArrow(12, 14)); //26
console.log("add: ", add(12, 10)); //22
console.log("sub: ", sub(12, 100)); //-88

console.log("\n##### Ternary Operator #####");
/*
 * --------------------------------
 *  Ternary Operator ( (?) (:) )
 *  Bedingung ? Wert-wenn-true : Wert-wenn-false;
 * --------------------------------
 */
let tempOdd2 = 11;
tempOdd2 % 2 === 0 //Bedingung
  ? console.log(`Die Zahl  ${tempOdd2} ist gerade`) // Wenn meine Bedingun wahr ist, dann wird diese Zeile ausgeben
  : console.log(`Die Zahl ${tempOdd2} ist ungerade`); // ansont

// Eine Party Unter 50. //
// Person über 50, darf nicht zur Party
let person = 41;
/* if (person >= 50) {
  return "Raus !!!";
} else {
  return "willkommen";
} ✅❌✍️✏️👉
  */
person >= 50 ? console.log("Sorry !!! ❌") : console.log("willkommen ✅");

/*
 * --------------------------------
 *   Nächste Themen:
 *--------------------------------
 * - Operatoren
 * - Ternary Operator (?:)
 * - Schleifen (for, while)
 * - Funktionen vertiefen
 */
