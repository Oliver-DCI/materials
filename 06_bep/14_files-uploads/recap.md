# Dateien Hochladen
## Was ist Multer?
- Das ist eine Bibliothek, um Dateien hoch zuladen
   - setup
    ```bash
    bun add multer express  && bun add -D @types/multer @types/express 
    ```

- Man kann ein oder mehrere Bilder hochladen
   - für ein Bilder
      ```ts
      app.post("/upload-files", upload.single("avatar"), (req. res, next) => {})
      ```
   - für mehrerere Bilder:
      ```ts
      app.post("/upload-files", upload.array("avatar", 10), (req. res, next) => {})
      ``` 
- Um die Verbindung zum hochgeladen Dateien zu ermöglichen, sollte man im Frontend den Type: `type: "file"` wählen und auch auf den Namen muss auch achten.

- Mit `multer.diskStorage(...)` kann man das Ziel des Speichern festelegen und mann auch auch in der Implemetierung verweiden, dass das hochgeladene Bild sich überschreiben.

- 