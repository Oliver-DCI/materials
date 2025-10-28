// ## Man kann mit dieser Funktion 2 Strings zusammenfügen
export function addString(str1, str2) {
  //return  str1 + str2;
  return str1.concat(str2);
}

// ## Man kann mit dieser Funktion, dass erster Buchtabe eines Worts großchreiben.
export function wordToUpperCase(word) {
  return word[0].toUpperCase() + word.slice(1); // slice(1):= bitte ab der Position 1 bis  zum Schluß schneiden
}

export const greet = "Hallo ";

/* function printFunction(input) {
  console.log(input);
}

export default printFunction;
 */
