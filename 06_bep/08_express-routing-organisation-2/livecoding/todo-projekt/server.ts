import express from "express";
import type { Request, Response, NextFunction } from "express";
import { errorHandler } from "./src/middleware/errorHandler";
import CreateHttpError from "http-errors";
import morgan from "morgan";
import todoRouter from "./src/routes/todoRouter";

const app = express();
const port = Bun.env.PORT ? Number(Bun.env.PORT) : 4005; // process.env
const serverUrl = `http://localhost:${port} `;

// 1. Frontend: Statische Dateien servieren (CORS-Lösung!)
app.use(express.static("public"));

//## Globale middlewares
app.use(express.json()); // wichtig für den Body
app.use(morgan("dev"));
// app.user(cors())

app.get("/", (req: Request, res: Response) => {
  return res.json({ msg: "Hallo Bun" });
});
// ## Hier kommt unsere Route-Middleware
app.use("/api/todos", todoRouter);
//app.use("/api/users", usersRouter);

// ## Notfound-Endpoint
app.use((req: Request, res: Response, next: NextFunction) => {
  return next(CreateHttpError("Endpoint - notFound"));
});

//## Middleware-Error
app.use(errorHandler);

//## Server startet
app.listen(port, () => console.log(`Im running on port ${serverUrl}`));
