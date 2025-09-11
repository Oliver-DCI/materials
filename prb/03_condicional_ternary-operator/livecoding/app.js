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
