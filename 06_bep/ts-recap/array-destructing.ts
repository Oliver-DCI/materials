/**********************************
 *
 *   Destructurierung von Arrays
 *
 *****************  */

const people: (number | string)[] = ["Jana", "Schulz", 33];

/* const _firstName = people[0]; // "jana"
const _lastName = people[1]; // "Schulz"
const _age = people[2]; // 33
 */
//console.log(_firstName, _lastName, _age);
const [_firstName, _lastName, _age] = people;

console.log(_firstName, _lastName, _age);
