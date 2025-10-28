import type { Request, Response, NextFunction } from "express";
import { isHttpError } from "http-errors";

export function errorHandler(
  error: any, // oder besser: err: AppError (wenn mit Interface)
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    let errorMessage = "An unknown error occurred";
    let statusCode = 500;

    if (isHttpError(error)) {
      statusCode = error.status;
      errorMessage = error.message || errorMessage;
    }

    res.status(statusCode).json({ error: errorMessage });
  } catch (error) {
    next(error);
  }
}
