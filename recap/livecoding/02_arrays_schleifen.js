/*
 * --------------------------------
 *   Nächste Themen:
 * ✅❌✍️✏️👉
 *--------------------------------
 * - String-Methoden
 * - Schleifen (for, while)
 * - Funktionen vertiefen
 * - Array
 */
/*
 * - String - Methode:
 * - toUpperCase(), toLowerCase()
 * - trim()
 * - slice(), Damit kann man Wörter bzw. Texte schneiden
 *.  0 1 2 3 4 5 6 7 (Index eines Strings)
 * - m a t t h i a s
 */
console.log("\n##### String-Methoden ✅ #######");

let temp = "            achampi@gmx.pe        "; //hierfür brauchen wir trim()-Methode, damit ich mich einloggen kann

//#### trim()
console.log("Test_trim:", temp.trim());
temp = "matthias";

//#### toUpperCase(),
console.log("\nTest_toUC:", temp.toUpperCase(), "✅"); //MATTHIAS
console.log("Test_toUL:", temp.toLowerCase()); //matthias

// Wir möchte nur einen Buchstaben verändern, Matthias

let result = temp[0];
console.log("result of Index O:", result);
result = result.toUpperCase();
console.log("result nach toUpperCase:", result); // Ausgabe M

//###### Slice
console.log("\n ###### slice()  ✅####");

let partOfName = temp.slice(1); // von der Position 1 bis zum Schluss,  Ausgabe atthias
console.log("\npartOfName:", partOfName); // atthias
result = result + partOfName;
console.log("Test_toUC:", result); //Matthias

console.log("###### Includes() #####");

//### Includes(), beinhaltet
// Syntax: variable.includes("a")
let vocals = "aeiou";
console.log("isIncludes:", vocals.includes("a")); // true

/*
 * --------------------------------
 *   Nächste Themen:
 * ✅❌✍️✏️👉
 *--------------------------------
 * - Math-Methoden
 * -
 */

console.log("power", Math.floor(100.1234)); // es wird zu 100 abgerundet
console.log("power", Math.ceil(100.1234)); // es wird zu 101 aufgerundet

console.log("power", Math.pow(2, 7)); // 128, d.h,  2 hoch 7
console.log("random", Math.random()); // zufällige Zahlen erstellen [0, 0.99]
console.log("random", Math.floor(Math.random() * 100)); // zufällige Zahlen erstellen [0
// , 100]

//
function stringWandler(input) {
  let temp = input; // 1. wir übernehmen, den Wert, den wir bearbeiten möchten
  let partOfWord = temp[0].toUpperCase(); // 2. erste Buchtabe entnehmen
  let restOfWord = temp.slice(1); // 3. Rest abschneiden
  temp = partOfWord + restOfWord; // zusammenfügen
  return temp;
}

console.log("\n stringWandler", stringWandler("david")); // Ausgabe soll David sein
console.log("stringWandler", stringWandler("sandra")); // Ausgabe soll Sandra sein
console.log("stringWandler", stringWandler("isabelle")); // Ausgabe soll Sandra sein

console.log("stringWandler", stringWandler("Velina")); // Ausgabe soll Velina sein

/* 
- wiederholen
- verinnerlichen
*/
