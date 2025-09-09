//✅❌✍️✏️👉
/* ##############################

# Variablen in JavaScript
##############################

=> Mit `let` kann ich einer Variablen später neue Werte zuweisen.
=> Mit `const` ist der Wert nach der Zuweisung fest (nicht veränderbar).
*/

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
console.log("PI:", PI);

/*
 *--------------------------------
 *   Operatoren: +, -, =, !=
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

/* 
*--------------------------------
*   typeof – Typ prüfen
*--------------------------------
=> typeof gibt den Typ einer Variable zurück
*/
let input = "Hello world!";

if (typeof input === "number") {
  console.log("Der Input ist eine Zahl");
} else if (typeof input === "boolean") {
  console.log("Der Input ist ein Boolean");
} else {
  console.log("Der Input ist ein String");
}

/*
 * --------------------------------
 *   Funktionen
 * --------------------------------
 * - Funktionsname :=> checkInput
 * - Parameter/Argument :=> Eingaben, die die Funktion Bekommt
 * - Bedingung :=> Logik, if (typeof input === "number")
 * - Rücgabe(return) :=>
 *
 * => Arrow Function (=>)
 */
const checkInput = (input) => {
  //Hier wird geprüft, ob
  if (typeof input === "number") {
    console.log("=> Input ist eine Zahl: ");
  } else if (typeof input === "boolean") {
    console.log("=> Input ist ein Boolean: ");
  } else {
    console.log("=> Input ist ein String: ");
  }
};

// Funktion testen
checkInput(123); // Ausgabe, Sumber
checkInput("Hallo"); // Ausgabe, String
checkInput(true); // Ausgabe, Boolean

/*
 * --------------------------------
 *  Ternary Operator ( (?) (:) )
 *  Bedingung ? Wert-wenn-true : Wert-wenn-false;
 * --------------------------------
 */

/*
 * --------------------------------
 *   Nächste Themen:
 *--------------------------------
 * - Operatoren
 * - Ternary Operator (?:)
 * - Schleifen (for, while)
 * - Funktionen vertiefen
 */
