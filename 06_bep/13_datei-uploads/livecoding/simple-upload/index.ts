import type { Response, Request } from "express";
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs"; // FileSystem

const app = express();
const port: number = 3001;

// ### Middleware -- express.json()
app.use(express.json());

// ## Wo soll gespeichert werden
const upload = multer({ dest: "uploads/" });

// ## Wir müssen die Datei umbenennen
function renameFile(file: Express.Multer.File): void {
  const newPath = path.join("uploads", file.originalname);
  fs.renameSync(file.path, newPath);
}

app.get("/", (req: Request, res: Response) => {
  return res.json({ msg: " Pause !!!!!" });
});

//####################
// ##
// ## Post für Upload-files
// ##
//##########################
app.post(
  "/api/upload-file",
  upload.single("file"),
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res
          .status(400)
          .json({ error: "Datei konnte nicht gefunden werden" });
      }
      renameFile(req.file);
      //console.log(req.file);
      return res.json({ message: "successfully", file: req.file });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Datei/Server-Fehler meldung " });
    }
  }
);
app.listen(port, () =>
  console.log(`Server läuft im Port http://localhost${port}`)
);
