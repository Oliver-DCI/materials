import type { Response, Request, NextFunction } from "express";
import express from "express";
import { upload } from "./middleware/multer-configuration";
import CreateHttpError from "http-errors";
import { errorHandler } from "./middleware/errorHandler";
import path from "path";
import cors from "cors";

const app = express();
const port: number = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

const baseUrl = "http://localhost:3000";

// Stelle statische Dateien bereit
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.json());

// ## Post für Upload-files

app.post(
  "/api/upload",
  upload.single("file"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        throw CreateHttpError(400, "Datei konnte nicht gefunden werden");
      }
      // ## Einstellung für Frontend
      // ## Hier müsen wir die Adresse des Ordners im Backend mitsenden: uploads/bild.jpg
      // ## Im Frontend data.fileUrl ansprechen
      const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;
      return res.json({ message: "successfully", fileUrl });
    } catch (error) {
      next(error);
    }
  }
);

// #######################################
// ## Mehr als eine Bild hochladen
// ## POST: upload.array(files, 3)
//####################################
app.post(
  "/api/upload-multi",
  upload.array("files", 3),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // ## statt "body" nehmen wir jetzt "files"
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0)
        throw CreateHttpError(400, "Die Bilder sind nicht angekommen");

      // ### Hier mappen wir alle Bilder und für jedes Bild bekommt einen bestimmten Namen
      const uploadFilesInfo = files.map((file) => {
        const fileUrl = `${baseUrl}/uploads/${file.filename}`;

        return {
          url: fileUrl,
          fileName: file.filename,
          originalName: file.originalname,
        };
      });
      return res.json({ message: "successfully", files: uploadFilesInfo });
    } catch (error) {}
  }
);

// ## Errorhandler abrufen
app.use(errorHandler);
app.listen(port, () =>
  console.log(`Server läuft im Port http://localhost${port}`)
);
