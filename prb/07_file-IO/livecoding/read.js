import fs from "fs"; // Filesystem

//## Daten lesen mit fs.readFileSystem()

const list = fs.readFileSync("./content/list.txt", "utf-8");
console.log("----------------------");
console.log("Meine Liste.", list);
console.log("----------------------");

//### Um Fehler zu vermeiden, sollten wir try...catch nutzen
//##
const path = "./content/file2.tx";
try {
  //Implemebtation
  const readContent = fs.readFileSync(path, "utf-8");
  console.log("Inhalt der Datei:", readContent);
} catch (error) {
  //Error Ausgabe
  console.log("ein Fehler ist beimLesen aufgetreten", error);
}
