import express from "express";
import type { Response, Request, NextFunction } from "express";
import { loggerMiddleware } from "./src/middleware/logger.ts";
import { checkAge } from "./src/middleware/checkAge.ts";
import { normalizeName } from "./src/middleware/normalizeName.ts";

const app = express();
const port: number = 3003;

// ### Middlewares
app.use(express.json());
app.use(loggerMiddleware);

// ## Main-Router
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ msg: "Wir brauchen die Pause !" });
});

// ### CheckAge
app.post("/checkAge", checkAge, (req: Request, res: Response) => {
  const { age } = req.body;
  return res.status(200).json({ msg: "✅ Willkommeen zu Wahl" });
});

// ### NormalizeName
app.post("/normalizeName", normalizeName, (req: Request, res: Response) => {
  const { name } = req.body;
  return res.status(200).json({ msg: `Hallo ${name} 😎` });
});

app.listen(port, () =>
  console.log(`Im running in port http:// localhost: ${port}`)
);
