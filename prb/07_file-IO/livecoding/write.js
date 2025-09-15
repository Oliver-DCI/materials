//### damit importieren wir das Modul fs und jetzt können wir es verwenden
import fs from "fs";

//##### Absolut Pfad
//Users/antoniochampihuarancca/tz-25-d01/tz-25-d01/prb/07_file-IO/livecoding/content/file1.txt

//#### Relativ
//./content/file1.txt

//#### Syncron

const fileContent = " Mein Wochenende war schön!";

fs.writeFileSync("./content/file.txt", fileContent);

//##### try... catch

const fileContent2 = " Mamma mir!!!!!!!! !";

try {
  // Implemetation
  fs.writeFileSync("./content/file2.txt", fileContent2);
  console.log("Datei wurde erfolgreich geschrieben");
} catch (err) {
  // Beschreibung von dem Fehler
  console.log("Ein Fehler ist beim Schreiben aufgetreten", err);
}

const list = `
1. Cafe
2. Milch
3. Zucker
4. Wasser
`;

try {
  fs.writeFileSync("./content/list.txt", list);
  console.log("Daten successfull");
} catch (error) {
  console.log("Ein Fehler ist beim Schreiben aufgetreten", error);
}
try {
  fs.appendFileSync("./content/list.txt", "5. Öl");
  console.log("Daten successfull");
} catch (error) {
  console.log("Ein Fehler ist beim Schreiben aufgetreten", error);
}
