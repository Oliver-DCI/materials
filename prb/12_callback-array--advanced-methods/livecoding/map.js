const numbers = [1, 2, 3, 5, 6, 7, 8, 9, 10];
let text = "hallooooo!, ich lerne Javascript und Typescript";

const newArray = [];
for (let index = 0; index < numbers.length; index++) {
  // console.log(numbers[index])
  newArray.push(numbers[index] * 2);
}
console.log("numbers:", numbers); // altes Array
console.log("newNmbers", newArray); // neues Array: [2,4,..]

// ## Beispiel 2
// ## ShortText
// //Gesuch
// [hal... ich... ler... Jav... und... Typ...]

let newArray2 = [];
const arrayText = text.split(" ");
console.log(arrayText);

for (let index = 0; index < arrayText.length; index++) {
  //console.log(arrayText[index].slice(0, 3) + "...");
  newArray.push(arrayText[index].slice(0, 3) + "...");
}

/*
 * -----------------------------
 *
 * ------------------------
 */
function myMap(array, callback) {
  let newArray = [];
  // wir iterieren duch unsere Elemente mithilfe des Array
  for (let index = 0; index < array.length; index++) {
    // ## in transformedValeu, speichern wir die Änderung des Array-Elements
    // ## so wie in Zeilen 7 und 23 brauchen wir den Index des Arrays
    let transformedValue = callback(array[index]);
    newArray.push(transformedValue);
  }
  return newArray;
}

console.log("\n########.  myMap() #############");

// ## Pfeil Funktion Implizit
const dobbleNumber = (number) => number * 2;
// ## Arrow Funktion Implizit (Pfeil Funktion)
const shortText = (input) => input.slice(0, 3) + "...";

//####----------Anwendung--------- #######
// aus Zeile 1 rufe ich das Array numbers
const result = myMap(numbers, dobbleNumber);
console.log("resul-dobble-numbers:", result); // [  2,  4,  6, 10, 12,  14, 16, 18, 20]

const newShortText = myMap(arrayText, shortText);
console.log("newShortText:", newShortText); // [ 'hal...', 'ich...', 'ler...', 'Jav...', 'und...', 'Typ...' ]

let names = ["thommy", "andre", "gustav", "julia"];

const temp = (name) => name[0].toUpperCase() + name.slice(1);

const newName1 = myMap(names, (name) => name[0].toUpperCase() + name.slice(1));
console.log("newName1", newName1); //  [ 'Thommy', 'Andre', 'Gustav', 'Julia' ]

//---------------------------
// #### array.map(callback)
// - Wir verwende ab sofort die Map-Methode
// @array.map()
//-----------------
const newName2 = names.map((name) => name[0].toUpperCase() + name.slice(1));
console.log("newName2", newName2); //  [ 'Thommy', 'Andre', 'Gustav', 'Julia' ]
