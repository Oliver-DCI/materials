/*
 * --------------------------------
 *  Recap
 * ✅❌✍️✏️👉
 *--------------------------------
 */
//########## Array
let numbers = []; // leeres Array
//const lengthOfArray = numbers.length; // Länge eines Arrays

//#### Array Methoden
numbers.push(12);
numbers.push(12, 3, 4, 5, -100);
const lengthOfArray = numbers.length; // Länge eines Arrays

console.log("Mein Array", numbers);

//############. Index
// Index eines Arrays :=> array[index] || array[i] || array[j]
console.log("Erstes Element eines Arrays:", numbers[0]); // 12;
//console.log("Letztes Element Arrays:", numbers[numbers.length - 1]); // -100;
// Man das Array befüllen, bevor man die Länge eines Arrays verwenden möchte
console.log("Letztes Element Arrays:", numbers[lengthOfArray - 1]); // -100;

console.log("\n###### for-Schleife #########");

//### for-Schleife
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i] * 2);
}

/*
 * --------------------------------
 *  Recap Übung
 * ✅❌✍️✏️👉
 *--------------------------------
 */
function calculateAverage(inputArray) {
  let result = 0;
  let lengthOfArray = inputArray.length;
  for (let j = 0; j < inputArray.length; j++) {
    // zwischen Rechnung
    result = result + inputArray[j];
  }

  result = (result / lengthOfArray).toFixed(1);
  return result;
}

const arrayOfAge = [12, 10, 9, 11, 13, 13, 12, 11, 12];

//Funktionsaufruf
let averageOfAge = calculateAverage(arrayOfAge);
console.log("Durchschnittsalter:", averageOfAge);

const arrayOfNote = [1.2, 1, 1.2, 1.1, 1.3, 1.3, 1.2, 1.1, 1.2];
//Funktionsaufruf
let averageOfNote = calculateAverage(arrayOfNote);
console.log("DurchschnittsNote:", averageOfNote);
