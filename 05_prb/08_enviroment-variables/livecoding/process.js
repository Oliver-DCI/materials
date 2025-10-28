/*
 * --------------------------------
 *  Umgebungsvariable, die deinem Node-Prozess zur Verfügung stehen
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 */
console.log("\n###### Objects in meinem Computer ##########");
// ## lass usn mal bitte, die Processe unseres Computers anschauen
//console.log(process);

// ## Was für ein Typ ist process
console.log("vom Welchem Typ ist Process", typeof process); //object

// ### version meines
console.log(process.version);

// ## Node.js Processe anzeigen lassen
console.log(process.env);

// ## Node.js Processe anzeigen lassen
console.log("process.env.USER:", process.env.USER); // antoniochampihuarancca

//##### test unsere eigene Umgebungsvaraiblen
//console.log("process.env.NAME:", process.env.NAME); //

const name = process.env.NAME || "sorry";
console.log(`Hallo ${name}, wie gehts dir?`);

/*
 * --------------------------------
 *  Umgebungsvariable, die deinem Node-Prozess zur Verfügung stehen
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 */
