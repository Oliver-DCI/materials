# Module in Node.js am Beispiel `filesystem` und `try ... catch`

Module in **Node.js** sind **Wiederverwendbare Code-Einheiten** (Variablen, Funktionen, Klassen, Objekte), die es uns ermöglichen, unseren Code in separate Dateien zu organisieren. Sie helfen, den globalen **_Namensraum_** sauber zu halten und die **_Lesbarkeit_** und **_Wartbareit_** unseres Projekts zu verbessern.

- Um sie in einer anderen Datei zu verwenden, müssen wir sie explizit `exportieren`, und dann sie in anderen Dateien `importieren` bzw. Projekt.

## File Input(I)/ Output(0)

![alt text](./assets/node-js-fs.png)

NodeJS bietet viele **_Module_**, die uns ermöglichen, Daten zu lesen, zu schreiben, anzuhängen, etc.  
Ein wichtiger Modul ist das **Node.js- `filesystem`**, abgekürzt `fs`.  
Dies ist ein integriertes Nodejs-Modul, das den Zugriff auf das Datensystem des Computer ermöglicht.

**Was kann man damit machen?**

| Aufgabe                    | Methode (async)   | Methode (sync)                                              | Beschreibung                                                                  |
| -------------------------- | ----------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Datei **lesen**            | `fs.readFile()`   | `fs.readFileSync()`                                         | Liest den gesammten Inhalt einer Datei.                                       |
| Datei **schreiben**        | `fs.writeFile()`  | `fs.writeFileSync()`                                        | Erstellt Daten in eine Datei( überschreibt, wenn die Datei bereits existiert) |
| Daten **hinzufügen**       | `fs.appendFile()` | `fs.appendFileSync()`                                       | Hängt Daten ans Ende einer bestehenden Datei an.                              |
| Datei **löschen**          | `fs.unlink()`     | `fs.unlinkSync()`                                           | Entfernt eine Datei aus dem Dateisystem.                                      |
| Datei **umbenennen**       | `fs.rename()`     | `fs.renameSync()`                                           | Ändert den Namen oder Pfad einer Datei.                                       |
| Verzeichnis erstellen      | `fs.mkdir()`      | `fs.mkdirSync()`                                            | Erstellt ein neues Verzeichnis.                                               |
| Verzeichnis lesen          | `fs.readdir()`    | `fs.readdirSync()`                                          | Liest den Inhalt eines Verzeichnisses.                                        |
| Verzeichnis löschen        | `fs.rmdir()`      | `fs.rmdirSync()`                                            | Löscht ein leeres Verzeichnis.                                                |
| Prüfen, ob Datei existiert | `fs.existsSync()` | Gibt `true` zurück, wenn die Datei existiert; sonst `false` |

**👉 Wir konzentrieren uns heute auf das Lesen und Schreiben**

---

### Unterschied: Synchron vs Asynchron

- **Synchron**: Der Code **wartet**, bis eine Aufgabe abgeschlossen ist.  
  👉 Blockiert andere Befehle, bis die Datei verarbeitet wurde.
  - **☕ Beispiel (Alltag):**  
     Du stellst in einer Schlange an der Kaffee Maschine  
     Solange die Person vor dir nicht fertig ist, kannst du keinen Kaffee bestellen.  
     👉 Du musst **warten**.
  -
- **Asynchron**: Der Code läuft **weiter**, während die Aufgabe im Hintergrund erledigt wird.  
   👉 Blockiert nicht, besser für Server und parallele Prozesse.

  - **🍕 Beispiel (Alltag):**  
     Du bestellst eine Pizza und gehst zu deinem Tisch.  
     Der Pizzabäcker ruft dich, wenn die Pizza fertig ist.  
     👉 Du musst **nicht warten**.

---

**👉 Wir konzentrieren uns heute auf das Lesen und Schreiben mit `readFileSync()` und `writeFileSync()`**

### Datei einlesen: 🧑‍🎓 `readFile()` oder `readFileSync()`

**Syntax:**
![readFile-](./assets/readFile-readFileSync.png)

**Beispiel**

```js
import fs from "fs";

//Syncron ...
const readData = fs.readFileSync("./content/file.txt", "utf8"); // //Was wäre es, wenn ein Fehler auftrit?(Lösung-try...catch)
console.log("File-content:", readData);

//Asyncron ...
fs.readFile("./content/file.txt", "utf-8", (err, readData) => {
  if (err) {
    console.error("Error", err);
  } else {
    console.log("File-content:", readData);
  }
});
```

### Datei schreiben ✍️: `fs.writeFile()` oder `fs.writeFileSync()`

**Syntax:**

![wirteFile-](./assets/writeFile-writeFileSync.png)

```js
const fileContent = "Mama mia....!";

//Syncron ...
fs.writeFileSync("./content/write.txt", fileContent); //Was wäre es, wenn ein Fehler auftrit?(Lösung-try...catch)

//Asyncron ...
const fileContent = "hallo welt";
fs.writeFile("./content/write.txt", fileContent, (err) => {
  if (err) {
    console.error("Ein Fehler ist aufgetreten", err);
  } else {
    console.log("Dazei wurde erfolgreich geschrieben!");
  }
});
```

## Fehlerbehandlung `try ... catch`

- Fehler sind Freunde und Helfer, die uns wertvolle Information geben.

**Beispiel asu dem alltag (🚕)**

- **_Warnleuchten im Auto:_** Eine leuchtende Motorlampe ist nervig, aber sie sagt dir genau, was los ist. Sie verhindert, dass dein Motor komplett kaputtgeht. Genauso sagen uns Fehler in Node.js, dass wir ein Problem haben, und geben uns die Chance, es zu beheben, bevor alles abstürzt.

- Wenn unser Programm auf Fehler stößt, zum Beispiel, weil eine Datei fehlt, wollen wir den Fehler gezielt behandeln, damit die Anwendung nicht abstürzt.

### Der `try...catch`

![try-catch](./assets/try-catch.png)

**Beispiele:**

```js
import fs from "fs";

const fileContent = "Ich bin eine synchrone Datei";
try {
  fs.writeFileSync("./content/write.txt", fileContent);
  console.log("Datei wurde erfolgreich geschrieben.");
} catch (err) {
  console.error("Ein Fehler ist beim Schreiben aufgetreten:", err);
}

try {
  const readData = fs.readFileSync("./content/write.txt", "utf-8");
  console.log("Die Datei wurde erfolgreich gelesen.");
  console.log("Inhalt der Datei:", readData);
} catch (err) {
  console.error("Fehler beim Lesen der Datei:", err);
}
```

## Links

- [node.js](https://nodejs.org/api/fs.html)
- [Was ist das Node.js-FS-Modul (Dateisystem)?](https://heynode.com/tutorial/what-fs-file-system-module/)
- [Node.js-Einführung: Die JavaScript-Laufzeitumgebung im Überblick](https://www.ionos.de/digitalguide/websites/web-entwicklung/einfuehrung-in-nodejs/#content-was-ist-nodejs)

## Videos

- [File Handling in NodeJS](https://www.youtube.com/watch?v=YazJFb_i4A0)
- [Lerne Node.js in 30 Minuten // Node JS Tutorial Deutsch](https://www.youtube.com/watch?v=SSCeKhoY8Kk)
- [Node.js Tutorial für Anfänger | Lerne Node in 90 Minuten](https://www.youtube.com/watch?v=s6KEnPfFpZw)
- [Lerne Modulare Programmierung in JavaScript](https://www.youtube.com/watch?v=avNkszcYBSw)

## Aufgabe

[250915-filesystem-try-catch](https://classroom.github.com/a/CGbSnNdf)
