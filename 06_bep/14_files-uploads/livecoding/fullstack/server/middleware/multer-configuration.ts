import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";

//multer.diskStorage(destination, filename)
const storage = multer.diskStorage({
  //Bestimmt Zielverzeichnis
  destination: function (req, file, callback) {
    //const uploadPath = "./uploads";
    const uploadPath = path.join(process.cwd(), "uploads"); // Verwende path.join für bessere Kompatibilität

    // Prüfen, ob der Ordner existiert, falls nicht, erstellen
    if (!fs.existsSync(uploadPath)) {
      try {
        // Erstellen des Ordners (synchron)
        fs.mkdirSync(uploadPath, { recursive: true });
      } catch (err) {
        // Fehler beim Erstellen des Ordners behandeln
        const uploadPath = path.join(process.cwd(), "uploads"); // Verwende path.join für bessere Kompatibilität

        // Prüfen, ob der Ordner existiert, falls nicht, erstellen
        if (!fs.existsSync(uploadPath)) {
          try {
            // Erstellen des Ordners (synchron)
            fs.mkdirSync(uploadPath, { recursive: true });
          } catch (err: any) {
            // Fehler beim Erstellen des Ordners behandeln
            return callback(null, err);
          }
        }
      }
    }
    callback(null, uploadPath); // lege den Zielordenr fest
  },
  //bestimmt Dateiname
  filename: function (req, file, callback) {
    // Beispiel: bild.jph => ["profile", "jpg"]
    const suffix = file.originalname.split(".").at(-1);
    let filename = uuidv4();
    filename = `${filename}.${suffix}`;
    callback(null, filename);
  },
});
//Erstelle des Upload , abhängig vom Storage
export const upload = multer({
  // ## Einstellung zum Speicher und  Dateienumbenennung
  storage: storage,

  // ## Eistellung für Anzahl der Bilder, Dateiegröße und Felderanzahl
  limits: {
    // ## Dateigröße festlegen
    // ## 1M := 1 * 1024 * 1024 Bytes
    fileSize: 2 * 1024 * 1024,

    // ## Anzal der Dateien festlegen
    files: 3,

    // ## Anzahl der Felder
    fields: 10,
  },
  fileFilter: (req, file, cb) => {
    const callback: (error: Error | null, accepted: boolean) => void =
      cb as any;

    if (file.mimetype.startsWith("image/")) {
      callback(null, true);
    } else {
      callback(
        new Error("FileType: Nur Bilddateien (JPEG, PNG, GIF, SVG) sind erlaubt."),
        false
      );
    }
  }
});
