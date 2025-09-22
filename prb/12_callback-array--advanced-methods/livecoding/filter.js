/**
 * Implementiert eine eigene Version der Array.prototype.filter() Methode.
 * @param {Array} array Das zu verarbeitende Array.
 * @param {Function} callback Die Funktion, die für jedes Element aufgerufen wird.
 * @returns {Array} Ein neues Array mit den gefilterten Elementen.
 */

function myFilter(array, callback) {
  let newArray = [];
  // Gehe jedes Element des original-Arrays  durch
  for (let i = 0; i < array.length; i++) {
    // ## callback = "Regel, was mit jedem Element passieren soll"
    // ## Die Callback-Funktion erhält das Element, den Index und das ganze Array

    if (callback(array[i])) {
      // ## Füge das gefilterte Erbegnis dem neuen Array hinzu.
      newArray.push(array[i]);
    }
  }

  // ## Rückgabe
  return newArray;
}

/*
 * --------------
 * Wir testen unsere myFilter() Funktion
 *-------------------------
 *
 */
// ## Gegeben
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// ## Gesuch: [2,4,6,8,10];

const isEvenNumber = (number) => number % 2 === 0;

/* const evenNumbers = myFilter(numbers, isEvenNumber); //  [ 2, 4, 6, 8, 10 ]
console.log("evenNumbers:", evenNumbers); //
 */

const evenNumbers = myFilter(numbers, (number) => number % 2 === 0); //  [ 2, 4, 6, 8, 10 ]
console.log("evenNumbers:", evenNumbers); //

const oddNumbers = myFilter(numbers, (n) => n % 2 === 1);
console.log("oddNumbers:", oddNumbers); // [ 1, 3, 5, 7, 9 ]

/*
 *@array.filter(callback)
 */
const persons = ["Sandra", "Isabelle", "Stine", "Oliver", "Stine"];

const searchName = persons.filter((person) => person === "Stine");
console.log("searchName:", searchName);
