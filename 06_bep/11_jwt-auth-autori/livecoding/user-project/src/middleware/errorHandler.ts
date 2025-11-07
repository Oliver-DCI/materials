import type { Request, Response, NextFunction } from "express";
import { isHttpError } from "http-errors";

export function errorHandler(
  error: any, // oder besser: err: AppError (wenn mit Interface)
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error("Global error caught:", {
    name: (error as Error)?.name, // TypeError
    message: (error as Error)?.message, // Cann not read property
    stack: (error as Error)?.stack, // // Stack Trace
  });

  let errorMessage: string = "An unknown error occurred";
  let statusCode: number = 500;
  // ## Fehler loggen
  console.error("Global error caught:", {
    message: error.message,
    name: error.name,
    stack: error.stack,
  });
  if (isHttpError(error)) {
    statusCode = error.status || 500;
    errorMessage = error.message || errorMessage;
  }
  // ## . Generic error
  else if (error instanceof Error) {
    errorMessage = errorMessage || "Internal Server-error";
  }

  res.status(statusCode).json({ error: errorMessage, status: statusCode });
}
