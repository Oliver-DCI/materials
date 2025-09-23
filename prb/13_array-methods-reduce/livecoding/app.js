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
