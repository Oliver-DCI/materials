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
 *  
 */
