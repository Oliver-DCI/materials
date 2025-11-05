// src/server.ts
import express from "express";
import type { Request, Response, NextFunction } from "express";
import CreateHttpError from "http-errors";
import { errorHandler } from "./src/middleware/errorHandler";
import { authRouter } from "./src/routes/authRouter";
import { userRouter } from "./src/routes/usersRouter";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

const port = Bun.env.PORT ? Number(Bun.env.PORT) : 4000;
const serverUrl = `http://localhost:${port}`;
const API_FRONTEND = "http://localhost:5137";  // REACT
//-------------------------
// Globale Middlewares
//---------------------
//app.use(express.static("public"));

app.use(
  cors({
    origin: API_FRONTEND,
    credentials: true, // sehr wichtig für Cookies
  })
);

app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  return res.json({ msg: "hallo Welt" });
});

//----------------------
// ## Router-middleware
//-----------------------
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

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

//----------------------------
// Hier startet unsere Server
//-----------------------------
app.listen(port, () => {
  console.log(`Server läuft auf:${serverUrl}`);
});
