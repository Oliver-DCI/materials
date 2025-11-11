import type { Response, Request, NextFunction } from "express";
import express from "express";
import { upload } from "./middleware/multer-configuration";
import CreateHttpError from "http-errors";
import { errorHandler } from "./middleware/errorHandler";
import cors from "cors";

const app = express();
const port: number = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
// Stelle statische Dateien bereit
app.use("/uploads", express.static("uploads"));

// ## Post für Upload-files

app.post(
  "/api/upload-file",
  upload.single("file"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        throw CreateHttpError(400, "Datei konnt nicht gefunden werden");
      }
      //## Einstellung für Frontend
      const fileUrl = `http://localhost:3000/api/upload-file/${req.file.fieldname}`;
      return res.json({ message: "successfully", file: req.file.filename });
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
