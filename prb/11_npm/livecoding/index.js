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
console.log(arrayOfObjects); // {  name: "alpha1",  status: "online"};
