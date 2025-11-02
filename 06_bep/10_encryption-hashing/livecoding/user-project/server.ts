// src/server.ts
import express from "express";
import type { Request, Response, NextFunction } from "express";
import CreateHttpError from "http-errors";
import { errorHandler } from "./src/middleware/errorHandler";

const app = express();

const port = Bun.env.PORT ? Number(Bun.env.PORT) : 4000;
const serverUrl = `http://localhost:${port}`;

app.use(express.json());

//---------------------------------
// ## Notfound-Endpoint
//-------------------------------------
app.use((req: Request, res: Response, next: NextFunction) => {
  return next(CreateHttpError("Endpoint - notFound"));
});

//--------------------------
// Middleware Error-Hanlder
//-------------------
app.use(errorHandler);
app.listen(port, () => {
  console.log(`Server läuft auf:${serverUrl}`);
});
