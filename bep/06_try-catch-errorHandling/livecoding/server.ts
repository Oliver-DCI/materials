import express from "express";
import type { Response, Request, NextFunction } from "express";
import { loggerMiddleware } from "./src/middleware/logger.ts";
import calculateRouter from "./src/routes/calculatorRouter.ts";
import { errorHandler } from "./src/middleware/errorHandler.ts";
import CreateHttpError from "http-errors";
import morgan from "morgan";
const app = express();
const port: number = 3004;

// ### Middlewares
app.use(express.json());
app.use(morgan("dev"));

// ## Router-middleware für den Endpoint
app.use("/api/calculator/", calculateRouter);

//----------Endpoint notFound -----------------
// Fallback-middleware
//
app.use((req: Request, res: Response, next: NextFunction) => {
  return next(CreateHttpError("Endpoint not Found"));
});

//-----------ErrorHandler----------------
// ## ErrorHandler rufen  wir hier IMMER ab.
app.use(errorHandler);

//###
app.listen(port, () =>
  console.log(`Im running in port http:// localhost:${port}`)
);
