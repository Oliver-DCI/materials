import type { Request, Response, NextFunction } from "express";
import { isHttpError } from "http-errors";
import multer from "multer";

export function errorHandler(
  error: any, // oder besser: err: AppError (wenn mit Interface)
  req: Request,
  res: Response,
  next: NextFunction
) {
  // ## http-errors oder andere Fehler
  // ## Fehler initialisieren
  let errorMessage = "An unknown error occurred";
  let statusCode = 500;
  let details = {};

  // ## 1. Multer-Fehler (muss separat behandelt werden, da sie MulterError-Objekte sind)
  if (error instanceof multer.MulterError) {
    statusCode = 400;
    errorMessage = "Upload-Fehler: Die Datei ist ungültig oder zu groß.";
    details = { code: error.code };

    // ## HTTP-Fehler behandelt(CreateHttpError)
  } else if (isHttpError(error)) {
    statusCode = error.status;
    errorMessage = error.message;
    console.error(`HTTP Fehler (${statusCode}):`, error.message);
  } else {
    console.error("Interner Fehler (500):", error);
  }

  return res
    .status(statusCode)
    .json({ errorMessage: errorMessage, ...details });

  //NICHT next() verwenden. !!!!!!Wichtig
}
