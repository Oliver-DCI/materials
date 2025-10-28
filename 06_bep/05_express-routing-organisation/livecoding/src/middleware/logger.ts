import type { Response, Request, NextFunction } from "express";
export function loggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  // ## 1. liest die Anfrage
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  // Das ist die Zeitstempel: [${new Date().toISOString()}
  // Das ist die gerade aufrufene Methode: ${req.method}
  // das gibt uns die Endpoint: ${req.originalUrl} zurück
  next();
}
