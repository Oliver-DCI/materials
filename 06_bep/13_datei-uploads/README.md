# File Uploads

**Unsere Ziele für heute**

- Grundlagen des Datei-Uploads mit Multer (`bun add multer`) lernen
- Einfache Express-Api aufsetzen
- Bilder local speichern

## 1. Multer

"Multer ist eine Middleware, die das Verarbeiten von Formulardaten, insbesondere das Hochladen von Dateien, in Express-Anwendungen erleichtert. Mit **_Multer_** kannst du Dateiuploads einfach verwalten, indem du eine Vielzahl von Konfigurationsoptionen und Erweiterungen bereitstellst."[1].

### 1.2 Daten mit Multer speichern

**`multer.diskStorage({ destination, filename})`**

Der Code `multer.diskStorage()` in Node.js mit der Middleware Multer definiert die Speicherstrategie für hochgeladene Dateien, wenn sie auf der Festplatte gespeichert werden. Diese Methode ermöglicht es dir, genau zu steuern, wohin und wie die hochgeladenen Dateien gespeichert werden sollen.

Hier ist eine grundlegende Verwendung von `multer.diskStorage()`:

```js
import multer from "multer";
import { v4 as uuidv4 } from "uuid";

//multer.diskStorage(destination, filename)
const storage = multer.diskStorage({
  //Bestimmt Zielverzeichnis
  destination: function (req, file, callback) {
    const uploadPath = "./uploads/";
    callback(null, uploadPath); // lege den Zielordenr fest
  },
  //bestimmt Dateiname
  filename: function (req, file, callback) {
    // Beispiel: bild.png => ["bild", "jpg"]
    const suffix = file.originalname.split(".").at(-1);
    let filename = uuidv4();
    filename = `${filename}.${suffix}`;
    callback(null, filename);
  },
});
//Erstelle des Upload , abhängig vom Storage
exportconst upload = multer({ storage });
// zum Test Zweck const upload = multer ({dest: "uploads"})
```

### 1.3 Implementierung in den Controllers

![alt text](./assest/controllers_upload.png)

#### Setup einrichten

1. Multer installieren

   ```bash
   bun add multer            # JavaScript
   bun add -D @types/multer  # TypeScript

   ```

2. Controllers schreiben/implementieren

   - Hochladen: `POST`-Methode
   - Anzeigen: `GET`- Methode

3. Funktionen verwenden:

   - **_`cwd()`_**: Gibt das aktuelle Arbeitsverzeichnis zurück (Root-Verzeichnis des Projekts). Wird mit path.join kombiniert, um den Speicherort uploads festzulegen.

   - **_`upload.single("profileImage")`_**: Multer verarbeitet genau ein Feld mit dem Namen profileImage. Das wird im `req.file` gespeichert. (**_Akzeptiert nur eine einzelne Datei_**)

   **Beispiel**

   ```ts
   upload.single("ProfileImage");
   ```

   - **_`upload.array("profileImage", 10)`_**: Multer verarbeitet ein Feld mit dem Namen profileImage und durch die Option `array` ist möglich viele Bilder hoch zu laden und diese werden im `req.files` gespeichert. (**_Akzeptiert mehrere Dateien mit demselben Feldnamen_**)

   **Beispiel**

   ```ts
   upload.array("ProfileImage", 5);
   ```

- **_`Upload.none()`_** verarbeitet nur Textdaten, also keine Datei-upload.

- **_`req.file.filename`_**: Multer gibt den generierten Dateinamen zurück (z. B. profileImage-12345678.jpg). Dies wird in der Datenbank gespeichert.

## Test mit Postman

1. Methode: Post `POST`
2. URL: `http://localhost:3000/api/upload-multi`(Bilder) oder `http://localhost:3010/api/upload-single`
3. Body :`form-data`, Key: `ProfileImage`, option:`file`, `selects files``

![Text](./assest/test-postman.png)

## 2 Anwendung im Frontend

![Bild-Form](./assest/form_frontend.png)

## 3. Bilder Validierung und automatische Verarbeitung

Beim Upload von Bildern sollte man immer prüfen:

- Dateigröße des File-Uploads (z.B 1,2 MB)
- Dateityp (nur `jpg`, `jpeg`, `png`, etc )
- Automatisch verarbeitung(verkleinerung, auf Virenprüfung)

**Lösung**

- Man kann diese Optionen im `const upload = multer({}) ` enrichten.

```ts
// ## Upload-Konfiguration mit Validierung
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB Erlaub
  },
});
```

## Theorie, wie es in der Produktion gemacht wird

- Bilder werden meistens mit `uuid()` unbennant, um einfach zu parsen
  - 7ede71d6-8d78-44f3-9b5a-9521945e2402.pdf
  - ea477375-98d7-4f08-b5ec-19d4bcbfc44a.jpg
  - b0df7b49-71cb-49f0-8bfa-da79a964c88f.png
- Wir können die usprünglichen Dateinamen nicht beibehalten.

  - Sehr bald werden zwei Benutzer `profile.jpg` hochladen

- Eine gängige Methode, um Dateien tatsächlich in der Cloud-Objektspeicherung zu speichern

  - AWS S3
  - Cloudinary

**Zusammenfassung**

- Multer ist eine Middleware für Express, die das Hochladen von Dateien ermöglicht. Es verarbeitet multipart/form-data, das bei Datei-Uploads im Browser/Postman verwendet wird.

- `multer.diskStorage` speichert Dateien im lokalen Ordner uploads/.

## Referenz

1. [NPM -- Multer](https://www.npmjs.com/package/multer)
2. [Multer: Easily upload files with Node.js and Express](https://blog.logrocket.com/multer-nodejs-express-upload-file/)
3. [Multi-Form Data Uploads with React.js, Express, and Multer](https://medium.com/@byte.talking/multi-form-data-uploads-with-react-js-express-and-multer-b19adb3c1de2)
4. [How To Upload Images with a Node.js Backend in Multer and Express](https://www.digitalocean.com/community/tutorials/nodejs-uploading-files-multer-express)
5. [React File Upload](https://www.filestack.com/fileschool/react/react-file-upload/)
6. [How to upload files in React](https://uploadcare.com/blog/how-to-upload-file-in-react/)
7. [Building a File Uploader with React](https://medium.com/@blessingmba3/building-a-file-uploader-with-react-11dba6409480)

## Videos

- [So laden Sie Dateien in Node.js mit Express und Multer hoch](https://www.youtube.com/watch?v=i8yxx6V9UdM)
- [Uploading Files with React + NodeJS and Multer](https://www.youtube.com/watch?v=-7w2KtfiMEM)
- [Using a Cloudinary Upload Widget in a React App - Cloudinary Tutorial](https://www.youtube.com/watch?v=USKv2d02hOA)
- [Optimize Images in React with Cloudinary - Dev Hints](https://www.youtube.com/watch?v=OfdzJZHvhwo)
