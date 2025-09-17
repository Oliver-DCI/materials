// Achtung bei default export
import calculator from "./utilities/calculator.js";
import fs from "fs";

console.log(calculator("add", 2, 3)); //5
console.log(calculator("subtract", 5, 3)); //2
console.log(calculator("multiply", 5, 3)); //15
console.log(calculator("square", 5)); //25
