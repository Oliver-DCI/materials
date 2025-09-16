console.log("###### Objects ##########");
/*
 * --------------------------------
 *  Objekt
 * ✅❌✍️✏️👉
 *--------------------------------
 *
 */
const person = {};
// ## Was für eine typ ist?
console.log("TypeOf", typeof person); // Object

// ## Eigenschaften hinzufügen
//## object.property
person.name = "Gustav"; // Gustav ist vom Typ String
person.age = 30; // 30 ist Wert, deswegen brauchen wir keine Anführungszeichen
person.isMaried = false;

console.log("person:", person); //person: { name: 'Gustav', age: 30, isMaried: false }

// ## Eine Funktion zum Objekt hinzufügen
//## Funktionsvariable  zuweisen, object.funktionsvariable
const greet = function () {
  console.log(`Hallo, ich heiße ${this.name} und bin ${this.age} alt.`);
};

person.greet = greet;

console.log("\nperson:", person); //person: { name: 'Gustav', age: 30, isMaried: false, greet: [Function: greet] }

//## Wir möchten unsere Funktion aus dem Objekt person aufrufen
// ##
person.greet();

/*
 * --------------------------------
 *  Weiete Objekt
 *--------------------------------
 *
 */

const car = {
  key: "123hf58hshshs",
  marke: "BMW",
};
car.model = "chiquita";
car.baujahr = 2021;
car.extras = [{ farbe: "silver" }, { sitze: 4 }, "Sitzheizung"];

console.log("\nmyCar", car);
console.log("Baujahr:", car.baujahr); //2021
console.log("Sitze:", car.extras[1]); //2021

//## Funktion
const myCar = function () {
  console.log(` Mein Auto hat die Farbe ${this.extras[0].farbe}`);
};
car.myCar = myCar;

car.myCar();
