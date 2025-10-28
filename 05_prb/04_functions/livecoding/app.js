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

