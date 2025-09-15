/*
 * --------------------------------
 *  Anwendung unsere eigene Module
 * ✅❌✍️✏️👉
 *--------------------------------
 */
//######

import { calculateAverage, addNumbers } from "./module/myModuls.js";
import { readData } from "./module/myModuls.js";

let numbers = [100, 30, 56, 23, 56];
console.log("Average-of-Numbers:", calculateAverage(numbers));

//addieren
console.log("add-of-number", addNumbers(1, 2));

// wir möchten die Funktion readData verwenden
console.log("\n");

readData("./content/list.txt");
