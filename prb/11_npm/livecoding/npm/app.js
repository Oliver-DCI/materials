// ## zum Test := console.log("Hallo NPM !");
import { faker } from "@faker-js/faker";
import pico from "picocolors";
import fs from "fs"; // Dieses Paket ist Teil vom Node.js, deswegen müssen wir es nicht installieren, Got sei Dank
//
// ## Wir speichern unsere Person in einer Variable
const firstName = faker.person.firstName(); // Globale Variable
const lastName = faker.person.lastName();

// ## Picocolors verwenden, um
const usePicoForFirstName = pico.yellow(firstName);
const usePicoForLastName = pico.gray(lastName);

console.log(usePicoForFirstName + " " + usePicoForLastName);

//####### Zufällige Emojies ausgeben lassen
// ### Dies faker.helpers.arrayElement gibt uns aus einem Array zufällige Elemente
const emojies = ["👩‍💻", "👨🏻‍💻", "🛫", "🎯", "🚕", "🎊", "🎉"];
//const animals = ["dog", "cat", "bird"];

const showEmojies = faker.helpers.arrayElement(emojies);

console.log(showEmojies);

// ## Implemetire eine Funktion, welche eine Dummy von Personen estellt  ✅
//## person1 = { "id": "aiwer", "firstName": "Sandra", "lastName". "Nitsch", ...}
// ## [ {person1}, {person2}, ...]

function createPerson() {
  const firstName1 = faker.person.firstName();
  const lastName1 = faker.person.lastName();
  const id = faker.string.uuid();
  const birthDate = faker.date.birthdate({ min: 7, max: 20 });

  // ### das wird zurückgegeben
  return {
    id: id,
    firstName: firstName1,
    lastName: lastName1,
    birthDate: birthDate,
    avatar: faker.image.avatar(),
  };
}

// ## wir möchten unsere Personen in einem Array pushen, dafür können
// ## wir eine Anzahl festlegen

console.log(createPerson()); // ✅

const count = 20;
const persons = [];

for (let j = 0; j < count; j++) {
  //console.log(createPerson());
  persons.push(createPerson());
}

console.log(persons);

// ## Wir brauchen eine Funktion, welche die erstellte Personen in einer Datei bzw. JSON speichert.

function saveToFile() {
  try {
    fs.writeFileSync(
      "./db/persons.json",
      JSON.stringify(persons, null, 2), // 2 bedeutet Einrücken
      "utf-8"
    );
  } catch (error) {
    console.log(" Ein Fehler ist eingetreten", error);
  }
}
saveToFile();
