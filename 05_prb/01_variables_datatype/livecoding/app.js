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
*   typeof – Typ prüfen
*--------------------------------
=> typeof gibt den Typ einer Variable zurück
*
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

let input = "Hello world!"; // string und Ausgabe Hello Word

if (typeof input === "number") {
  console.log("Der Input ist eine Zahl");
} else if (typeof input === "boolean") {
  console.log("Der Input ist ein Boolean");
} else {
  console.log("Der Input ist ein String");
}

console.log("\n##### Funktionen #####");

const variableNumber = 12; // z. B. 12, -12, 12.5
const variableString = "was123"; // jeder Text in Anführungszeichen
const variableBoolean = false; // true oder false
