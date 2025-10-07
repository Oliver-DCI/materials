console.log("Hello, wir traversieren über den DOM!");
console.log(document);

const headline = document.getElementById("headline"); // ID-Element ansprechen
console.log(headline?.textContent); // Inhalt vom H1-Element zeigen lassen

if (headline) {
  headline.textContent = "Wir lernen  TypeScript"; // wir ändern den Inahlt vom H1-Element
  headline.classList.remove("text-blue-500"); // ich lösche die TextFarbe aus der Klasse
  headline.classList.add("text-yellow-500");

  //######## CSS überschreibt die Tailwind-Einstellung
  headline.style.color = "violet";
  console.log(">>>>>>> Inhalt wurde aktualisiert!");
}

const text = document.getElementById("text");
if (text) {
  text.style.color = "blue";
  text.style.backgroundColor = "violet";
  text.style.padding = "10px";
  text.style.fontWeight = "bold";
}
//============================================
//
//  HTML-Inhalt vs. Reiner Text. (einlesen)
//
//=============================================
console.log("\n\n########## innerHTML | textContent | innerText");
// innerHTML, textContent und innerText
let resultInnerHTML = "";
let resultTextContent = "";
let resultInnerText = "";

// text holen wir uns aus der Zeile 17
const box = document.getElementById("box");
if (box) {
  resultInnerHTML = box?.innerHTML;
  resultInnerText = box?.innerText;
  resultTextContent = box?.textContent;
}
console.log(">>>>>> resultInnerHTML", resultInnerHTML);
console.log(">>>>> resultInnerText", resultInnerText);
console.log(">>>>>> resultTextContent", resultTextContent);

/*--------------
 * in der Klasse DEmo-Box möchten wir ein
 * Button hinzufügen
 */
console.log("\n\n########## neues Ele`ment hinzufügen");

const parent = document.querySelector(".demo-box");
//console.log(parent);

if (parent) {
  const newBtn = document.createElement("button");
  newBtn.style.padding = "50px";
  newBtn.style.background = "green";
  newBtn.style.color = "white";
  newBtn.style.borderRadius = "1rem";
  newBtn.style.cursor = "pointer";

  //text für das Button-Element
  newBtn.textContent = "Senden";

  parent.append(newBtn);
}
