import type { Response, Request, NextFunction } from "express";
import express from "express";
import { upload } from "./middleware/multer-configuration";
import CreateHttpError from "http-errors";
import { errorHandler } from "./middleware/errorHandler";
const app = express();
const port: number = 3000;

app.use(express.json());

// ## Post für Upload-files

app.post(
  "/api/upload-file",
  upload.single("avatar"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        throw CreateHttpError(400, "Datei konnt nicht gefunden werden");
      }
      return res.json({ message: "successfully", file: req.file });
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
