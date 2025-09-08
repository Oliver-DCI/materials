// LET
/* 
=> wenn ich mit let eine Varibale Zuweise, dann kann ich wieder eine neuen WErt zuweisen
=> 
*/
// Variablen festlegen / deklarieren
let value; // value = null;
//Variable Zuweisung
value = 12;
value = 20;
value = "test";
console.log(value);

value = false;
console.log("Value:", value);

/***
 *  Variablenm mit Const
 *
 */
const PI = 3.141516;
console.log("PI", PI);

/* ###################. DatenTypen 
=> Number. 
=> String
=> Boolean
=> null
=> Obj
=> 
*/
const variableNumber = 12; // 12.2, -12, usw
const variableString = "was123"; // Alle art von String
const variableBoolean = false; // {false, true}

/*
 * IF- Anweisung
 *  => ist die Zahl gerade oder ungerade
 *  => ist die Zahl Größe  oder kleine
 *  =>
 * 
 if (condition/Bedingung) {
   
   } else {
   
} 
 :=>  ich prüfe ob meine Zahl durch 2 teilbat ist, wenn dann ist eine gerde Zahl     
 := 2 / 2 := Rest 0 aber Dividen: 1 => 2 * 1 + 0 => 2, Dann ist die Nummer gerade  
 := 3 /2  :=. Rest 1, Dividen:    1 =>  2 * 1 + 1 => 3
 :=   5 / 2  % Rest 1 dividen: 2.   => 2 * 2 + 1 => 5
 */
let tempEven = 2;

if (tempEven % 2 === 0) {
  console.log(`Die Zahl ${tempEven} ist gerade`);
} else {
  console.log("Die Zahl ist ungerade");
}
let tempOdd = 3;

//if (tempOdd % 2 !== 0) {
if (tempOdd % 2 === 1) {
  console.log(`Die Zahl ${tempOdd} ist ungerade`);
} else {
  console.log("Die Zahl ist gerade");
}

// typ
// ich möchte eine Eingabe testen, ob sie vom Typ Boolean, Number oder String ist?
let input = "Hello word!"; //falsy Thruty
input = 100;

if (typeof input === "number") {
  console.log("Die Input ist eine Zahl");
} else {
  console.log(`Die Input ist ein String`);
}

/*
 * Schleife- Anweisung
 *
 */

//Arrow Funktion
const checkInput = (input) => {
  if (typeof input === "number") {
    console.log("----Die Input ist eine Zahl: ");
  } else {
    console.log(`---Die Input ist ein String: `);
  }
};

// Tärner Operator
// funktionen schreiben
// Schleifen
checkInput();
