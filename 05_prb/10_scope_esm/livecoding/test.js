/*
 *
 *--------------------------
 * Mini-Aufgabe
 * - Schreibe eine Funktion, die in einem Array von Objekten nach einem bestimmten Eigenschaft (name : "alpha1") sucht.
 *   Jedes Objekt soll zwei Eigenschaften haben:
 * -name (der Name des Servers)
 * -status (entweder "online" oder "offline").
 *
 * - Die Funktion soll prüfen, ob das gesuchte Server im Array vorhanden ist,
 *  und anschließend den Status dieser Person zurückgeben.
 * -
 *------------------------------
 *
 */
console.log("###### Mini- Aufgabe II ######");
const arrayOfObjects = [
  { name: "alpha1", status: "online" },
  { name: "alpha2", status: "offline" },
  { name: "alpha3", status: "online" },
  { name: "alpha4", status: "offline" },
];

// ## 1. Schritt
function getServerInfo(objectProperty) {
  //## wir brauchen wir eine globale Variable
  const objectStatus = [];

  // ##  wir brauchen eine Schleife um über die Elemnte zu marschieren
  for (let j = 0; j < arrayOfObjects.length; j++) {
    // ### Local Variable
    //### serverObject ist meine local Variable, weil sie in der for-Schleife
    let serverObject = arrayOfObjects[j];

    // Falls unsere Eigenschaft nach Namen sucht
    if (serverObject.name === objectProperty) {
      return serverObject;
    }
  }
  // ## Falls unsere Eigenschaft nach Status sucht.
  // ##  wir brauchen eine Schleife um über die Elemnte zu marschieren
  for (let j = 0; j < arrayOfObjects.length; j++) {
    // ### Local Variable
    //### serverObject ist meine local Variable, weil sie in der for-Schleife
    let serverObject = arrayOfObjects[j];

    // Falls unsere Eigenschaft nach Namen sucht
    if (serverObject.status === objectProperty) {
      objectStatus.push(serverObject);
    }
  }
  return objectStatus;
}

//## Test
console.log("Nach Namen: ", getServerInfo("alpha1")); // { name: 'alpha2', status: 'offline' }
console.log("\nNach status", getServerInfo("offline")); // [{ name: "alpha2", status: "offline" }, { name: "alpha4", status: "offline" }]
