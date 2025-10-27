import express from "express";
import type { Response, Request, NextFunction } from "express";
import { errorHandler } from "./src/middleware/errorHandler.ts";
import CreateHttpError from "http-errors";
import morgan from "morgan";

// ## Unsere Routes
import noticeRouter from "./src/routes/noticeRouter.ts";
import calculateRouter from "./src/routes/calculatorRouter.ts";

const app = express();
const port: number = 3004;

// ### Middlewares
app.use(express.json());
app.use(morgan("dev"));

// ## Router-middleware für den Endpoint: /api/calculator/sum
app.use("/api/calculator/", calculateRouter);
app.use("/api/notice", noticeRouter);

//----------Endpoint notFound -----------------
// ## Fallback-middleware
// ## Falls es ein Endpunkt bzw. url nicht gefunden wird, bekommen wir eine Rückmeldung
//.  dass dieser Nicht gibt.
// ##  Dann wird an die globale Middleware weitergeleitet.
app.use((req: Request, res: Response, next: NextFunction) => {
  return next(CreateHttpError("Endpoint not Found"));
});

//-----------ErrorHandler----------------
// ## ErrorHandler wird  IMMER hier abgerufen.
app.use(errorHandler);

//###
app.listen(port, () =>
  console.log(`Im running in port http:// localhost:${port}`)
);
