import type { Request, Response, NextFunction } from "express"; 
import { UnauthorizedError } from "express-jwt";

export function errorHandler(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) {

   // 🔹 express-jwt Fehler sauber behandeln
  if (error instanceof UnauthorizedError) {
    return res.status(401).json({
      error: "Ungültiger oder abgelaufener Token",
      status: 401,
    });
  }

  let message: string = "Internal Server error";
  let statusCode: number = 500;

  if (error.status) {
    statusCode = error.status;
    message = error.message;
  }
  // ## . Generic error
  /* else if (error instanceof Error) {
    message = error.message;
  } */

  if (statusCode >= 500) {
    console.error("Server Error:", message);
  }/*  else {
    console.log("Client Error:", message);
  } */

  res.status(statusCode).json({ status: statusCode, error: message });
}
