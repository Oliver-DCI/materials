import express from "express";
import type { Response, Request, NextFunction } from "express";
import { loggerMiddleware } from "./src/middleware/logger.ts";
import calculateRouter from "./src/routes/calculatorRouter.ts";

const app = express();
const port: number = 3004;

// ### Middlewares
app.use(express.json());
app.use(loggerMiddleware);

// ## Zentrale middleware für den Endpoint
app.use("/api/calculator/", calculateRouter);
//app.use("/api/users/", usersRouter);

// ## Main-Router
/* app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ msg: "Wir modulariesieren unseren Code !" });
});
 */
//###

app.listen(port, () =>
  console.log(`Im running in port http:// localhost: ${port}`)
);
