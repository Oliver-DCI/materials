console.log("###### Recap ##########");
/*
 * --------------------------------
 *  Recap
 * ✅❌✍️✏️👉
 *--------------------------------
 */
const arrayOfObjects = []; // leeres Array

// ## ich lege fest, ein Server-Objekt
const server1 = {
  name: "alpha1",
  status: "online",
};

// ## wir möchte unser Objektserver in das arrayObjetcs pushen
arrayOfObjects.push(server1);
console.log("arrayOfObjects", arrayOfObjects); // [ { name: 'alpha1', status: 'online' } ]

const server2 = {
  name: "alpha2",
  status: "offline",
};

const server3 = {
  name: "alpha3",
  status: "online",
};

// ## push server2 und server3 in das arrayOfObjects
// ## object.push(was wir darin pushen möchten)
arrayOfObjects.push(server2, server3, {
  name: "alpha4",
  status: "offline",
});

console.log("\nNew-arrayOfObjects", arrayOfObjects);
/* [
  { name: 'alpha1', status: 'online' },
  { name: 'alpha2', status: 'offline' },
  { name: 'alpha3', status: 'online' },
  { name: 'alpha4', status: 'offnline' }
] */

//## Letztes Element unseres Array anzeigen lassen
const lastElementOfArray = arrayOfObjects[arrayOfObjects.length - 1];
console.log("lastElementOfArray: ", lastElementOfArray);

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
 *------------------------------
 *
 */
console.log("###### Mini- Aufgabe######");

// ## 1. Schritt

function getServerInfo(serverProperty) {
  // ## 2. wir brauchen eine Schleife um über die Elemnte zu marschieren
  for (let j = 0; j < arrayOfObjects.length; j++) {
    //######
    // serverObject ist meine local Variable, weil sie in der for-Schleife
    let serverObject = arrayOfObjects[j];
    //console.log(j + 1, serverObject);
    // serverObject.name = "alpha1, ...."
    // "alpah2 === alpha1" := false
    // ....
    if (serverObject.name === serverProperty) {
      return serverObject;
    }
  }
  return undefined;
}

//## Test
console.log(getServerInfo("alpha1")); // { name: 'alpha1', status: 'online' }
