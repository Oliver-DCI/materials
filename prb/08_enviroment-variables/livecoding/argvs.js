//### process.argv ist ein Array in Node.js, das die Befehlszeilenargumente enthält,
//### mit denen der aktuelle Prozess gestartet wurde.
console.log(process.argv);

//## process.argv Elemente ansprechen bzw. zugreifen
const firstElement = process.argv[0];
console.log("firstElement:", firstElement); //opt/homebrew/Cellar/node/23.7.0/bin/node

const secondElement = process.argv[1];
console.log("secondElement:" + secondElement); ///Users/antoniochampihuarancca/tz-25-d01/tz-25-d01/prb/08_enviroment-variables/livecoding/argvs.js

/* onst thirdElement = process.argv[2];
console.log("thirdElement:", thirdElement); // antonio

console.log("Hallo", thirdElement);
 */

//### Wir möchten mit Zhalen arbeiten

/* const thirdElement = process.argv[2];
console.log("thirdElement:", thirdElement); // antonio

console.log("Hallo", thirdElement);
 */
const number = process.argv[2];
const result = number * 2;
console.log("Deine Nummer hat sich verdoppelt:", result);
