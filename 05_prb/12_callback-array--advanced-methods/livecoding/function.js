// ##Gegeben
let text = "hallooooo!, ich lerne Javascript und Typescript";
//Gesuch
// hal.... ich... ler... Jav... und... Typ...

//## Tradisionele Funktion
function shortText(input) {
  return input.slice(0, 3) + "...";
}

console.log("Result:", shortText(text)); // hal..
//console.log(text);

//### Arrow Funktion explizit (Pfeil Funktion)
const shortTextArrow = (input) => {
  return input.slice(0, 3) + "...";
};

// ## Arrow Funktion Implizit (Pfeil Funktion)
const shortTextArrowShort = (input) => input.slice(0, 3) + "...";

/*
 * BSP:2
 * gegeben: 2 vom Typ Integer
 * gesuch: 4
 */

let number1 = 12;

function dobbleNumber(number) {
  //number = number*2
  return number * 2;
}

console.log("dobbleNumber:", dobbleNumber(number1)); //24

number1 = 100;
// ## Pfeil Funktion Explizit
const dobbleNumberArrow = (number) => {
  return number * 2;
};
console.log("dobbleNumberArrow:", dobbleNumberArrow(number1)); //200
console.log("dobbleNumberArrow:", dobbleNumberArrow(10)); //20

number1 = 5;
// ## Pfeil Funktion Implizit
const dobbleNumberArrowShort = (number) => number * 2;

console.log("doblleNumberShort:", dobbleNumberArrowShort(number1)); //10
console.log("doblleNumberShort:", dobbleNumberArrowShort(1000)); //2000
