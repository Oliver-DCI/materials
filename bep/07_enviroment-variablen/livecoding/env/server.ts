//console.log(process.env);
import express from "express";
import type { Request, Response } from "express";

// ##
console.log("PORT: ", process.env.PORT);
console.log("API_WETTER", process.env.API_WETTER);

// ## mit Bun einlesen
console.log("PORT", Bun.env.PORT);
console.log("API_WETTER", Bun.env.API_WETTER);

const app = express();
const port = Bun.env.PORT ? Number(Bun.env.PORT) : 4000;
const serverUr = `http://localhost:${port}`;
const apiJSON = Bun.env.API_BASE_UR;

app.get("/", (req: Request, res: Response) => {
  return res.status(200).json({ msg: "Hallo Bun" });
});

app.listen(port, () => console.log(`Im running in port ${serverUr}`));
