//#### Meine erste Funktion
export function calculateAverage(inputArray) {
  let result = 0;
  let lengthOfArray = inputArray.length;
  for (let j = 0; j < inputArray.length; j++) {
    // zwischen Rechnung
    result = result + inputArray[j];
  }

  result = (result / lengthOfArray).toFixed(1);
  return result;
}

//############ meine erste Addierer
// number1 und number2 sind unsere Parameter
export function addNumbers(number1, number2) {
  return number1 + number2;
}
