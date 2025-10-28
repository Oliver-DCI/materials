/*
 * --------------------------------
 *  while Schleife:
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 */
console.log("###### While-Schleife #####");
let i = 0;
while (i < 3) {
  //body
  console.log("Durchlauf:" + i);

  //Zähler
  i++; // i wird jedes Mal um eins erhöht
}
/* 
##### Erster Durchlauf ##############
- Er prüft: Ist meine Zahl (i=0) kleiner als 3? Ja.

- Er sagt: "Durchlauf: 0".

- Er erhöht seine Zahl auf 1.

- Er prüft: Ist meine neue Zahl (1) kleiner als 3? Ja.

#### Zweite Durchlauf #################
 -Er sagt: "Durchlauf: 1".

- Er erhöht seine Zahl auf 2.

- Er prüft: Ist meine neue Zahl (2) kleiner als 3?  Ja.

#### Dritter Durchlauf ###################
- Er sagt: "Durchlauf: 2".

- Er erhöht seine Zahl auf 3.

- Er prüft: Ist meine neue Zahl (3) kleiner als 3? Nein. Er stoppt.
*/

//##### 2. Bsp
console.log("\n");

let teigMenge = 3;
let cookie = 0;
while (teigMenge > 0) {
  //body
  cookie++;
  teigMenge--; //3=>2, 2=>1, 1=>0, 0=> break
  console.log("Cookie Nummer " + cookie + " ist fertig!");
}
console.log(
  "Lagebestand:",
  teigMenge,
  "\nDer Teig ist alle. Insgesamt haben wir " + cookie + " 🍪 gebacken."
);

/*
/*
 * --------------------------------
 *  For Schleife:
 * ✅❌✍️✏️👉
 *--------------------------------
 * Syntax: for(startValue; condition; auf/abzählung){
   //Body
}
 */
console.log("\n###### For-Schleife #####");
/* let j = 0;
while (j < 3) {
  //body
  console.log("Durchlauf:" + j);

  //Zähler
  j++; // i wird jedes Mal um eins erhöht
} */
for (let j = 0; j <= 3; j++) {
  console.log(j + 1, "Durchlauf:" + j);
  // 1. Runde j=0; 0<=3(true)  => j=1 ✅
  // 2. Runde j=1; 1<=3(true)  => j=2 ✅
  // 3. Runde j=2; 2<=3(true)  => j=3 ✅
  // 4. Runde j=3; 3<=3(true)  => j=4 ✅
  // 5. Runde j=4; 4<=3(false)  =>  ❌ende
}

//### 2. Bsp
// Wir sollen in dem Array nach den gerade Zahlen suchen.
let mixNumbers = [1, 4, 5, 6, 7, 100, -12, 11];
console.log("\nbevor:=> ", mixNumbers);

let oddMixnumbers = []; // Diese Variable wichtig, damit wir unsere gesuchte Elemente speichern können

for (let i = 0; i < mixNumbers.length; i++) {
  //console.log(mixNumbers[i]); // So kann man den Inhalt eines Array ausgeben lassen

  if (mixNumbers[i] % 2 === 0) {
    //console.log(mixNumbers);

    oddMixnumbers.push(mixNumbers[i]);
  }
}
console.log(oddMixnumbers); //[ 4, 6 ]

//#### 3. Bsp
let letters = ["a", "n", "t", "o", "n", "i", "o"];
//console.log(letters.length - 1); //6
// "o, "i",...
let reverseLetters = [];
for (let index = letters.length - 1; index >= 0; index--) {
  //console.log(letters[index]); //
  reverseLetters.push(letters[index]);
}

console.log("result: ", reverseLetters); //  [  'o', 'i', 'n',  'o', 't', 'n',  'a']
