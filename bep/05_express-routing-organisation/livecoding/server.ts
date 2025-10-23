import express from "express";
import type { Response, Request, NextFunction } from "express";
import { loggerMiddleware } from "./src/middleware/logger.ts";

const app = express();
const port: number = 3004;

// ### Middlewares
app.use(express.json());
app.use(loggerMiddleware);

// ## Main-Router
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ msg: "Wir brauchen die Pause !" });
});


app.listen(port, () =>
  console.log(`Im running in port http:// localhost: ${port}`)
);
