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
      const fileUrl = `http://localhost:3000/uploads/${req.file.filename}`;
      return res.json({ message: "successfully", fileUrl });
    } catch (error) {
      next(error);
    }
  }
);

// ## Errorhandler abrufen
app.use(errorHandler);
app.listen(port, () =>
  console.log(`Server läuft im Port http://localhost${port}`)
);
