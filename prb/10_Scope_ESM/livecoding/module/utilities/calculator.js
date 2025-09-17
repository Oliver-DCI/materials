// ## um unsere Module zu verwenden, müssen wir sie importieren
// ## import
import { add, subtract } from "./math1.js";
import { multiply, square } from "./math2.js";

/* 
console.log("add(1, 2): ", add(1, 2)); // 3
console.log("subtract(1, 2): ", subtract(1, 2)); // -1
console.log("multiply(1, 2): ", multiply(1, 2)); // 2
console.log("square(2): ", square(2)); // 4

*/

export default function calculator(operation, number1, number2) {
  //## Für square() müssen wir etwas speziel behandeln

  /* if (operation === "square") {
    return square(number1);
  } */

  switch (operation) {
    // ## add
    case "add":
      return add(number1, number2);
    // ## subtract
    case "subtract":
      return subtract(number1, number2);
    //## multiply
    case "multiply":
      return multiply(number1, number2);
    //## square
    case "square":
      return square(number1);
    // ## Fall es keine Passende Operation gefunden wird
    default:
      return "ungültiger Wert";
  }
}
//##
//export default calculator;
