const numbers = [0, 1, 2, 3, 4, 5, 6];

// ## 1.  Wir brauchen eine Variable, um die Zwischen-Summe zu speichern
let sum = 0;
// ## 2. Nur mit einer Schleife können wir über das Array durchlaufen

for (let index = 0; index < numbers.length; index++) {
  //console.log(numbers[index]);
  //sum = sum + numbers[index];
  sum += numbers[index];
}

console.log(sum); //21

/*
 * --------
 *. Reduce (): array.reduce( (accumulator, currentValue) => {
 *    // Implementacion
 *  }, InitialValue)
 * --------
 */

// ### Explizite Deklaration
const sumTotal = numbers.reduce((accumulator, currentValue) => {
  console.log("accumulator:", accumulator, "currentValue:", currentValue);

  return accumulator + currentValue;
}, 0);
console.log(sumTotal); //21

// ### Implizite Deklaration
const sumTotal2 = numbers.reduce((acc, currValue) => acc + currValue, 100); //121

console.log(sumTotal2); // 121

console.log("\n##### Mix aufgaben #########");

//##### Miniaufgabe. ######
const shoppingBasket = [
  { product: "candy", price: 1.09, quantity: 2 },
  { product: "bread", price: 0.99, quantity: 1 },
  { product: "tea", price: 3.99, quantity: 1 },
  { product: "chips", price: 2.99, quantity: 1 },
  { product: "peanuts", price: 1.99, quantity: 3 },
];

//## Wir sollen die Endsume dieses ShoppingBasket rechnen
const totalSume = shoppingBasket.reduce((acc, currItem) => {
  return acc + currItem.price * currItem.quantity;
}, 0);

// So würde unsere Implementation kürzer aussehen
/* const totalSume2 = shoppingBasket.reduce(
  (acc, currItem) => acc + currItem.price * currItem.quantity,
  0
); */

console.log(totalSume); //16.12

//## Wir sollen das teuerste Produkt unseres Korbs finden bzw. filtern
const moreExpensivProduct = shoppingBasket.reduce((acc, currItem) => {
  //
  console.log(acc.price, currItem.price);

  if (acc.price > currItem.price) {
    return acc;
  }
  return currItem;
});
console.log(moreExpensivProduct);

//#### Grupieren
// Wie oft kommt jeder Buchstabe in diesen Namen

const name = "Antonionia";
const nameToArray = name.toLowerCase(); //antonionia
//const temp = [...nameToArray];
//console.log(temp);

// currValue :=== acc[currValue]
const letterCountReduce = [...nameToArray].reduce((acc, currValue) => {
  /*  acc[currValue] ? ++acc[currValue] : (acc[currValue] = 1);
  return acc; */
  // anstatt acc[index], schreiben wir jetzt acc[currentValue]
  console.log("acc:", acc, "===> ", "currentValue:", currValue);
  if (acc[currValue]) {
    ++acc[currValue];
    // falls wir bereist ein "a" haben, dann addiere 1 dazu; a:1, => a:2
    // n:1  , 6. Schritt, => n: 2
    // o:1  , 8. Schritt => o: 2
  } else {
    //Falls der Buchstabe noch nicht vorgekommen ist, dann setze  a:1
    acc[currValue] = 1;
    // a:1. , 1. Schritt
    // n:1  , 2. Schritt
    // t:1  , 3. Schritt
    // o:1  , 4. Schritt
    // n:1  , 5. Schritt
    // i:1  , 7. Schritt
  }
  return acc;
}, {});
console.log(letterCountReduce); // {a: 2, n: 3, t: 1, o: 2, i:2 }

//### Others Array Methoden
// every()
const isEvenNumbers = numbers.every((item) => item % 2 === 0);
console.log("isEvenNumbers: ", isEvenNumbers); // false

//## some()
const names = ["Oli", "Anton", "Jana", "Gustav", "Anja", "Oli"];
const findOli = names.some((item) => item === "Oli");
console.log(findOli); // true

//## find()
const findAnja = names.find((item) => item === "Anja");
console.log(findAnja); // Anja

const findProdcutCandy = shoppingBasket.find(
  (item) => item.product === "candy"
);
console.log(findProdcutCandy); // { product: 'candy', price: 1.09, quantity: 2 }

// ### forEach ist eine Prozeduale Array Methode
// ## Das kann man nicht in eienr Variable speichern

shoppingBasket.forEach((item) => console.log(item.product));
