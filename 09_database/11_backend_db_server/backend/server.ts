//console.log("Hello via Bun!");
import express, {
  type NextFunction,
  type Response,
  type Request,
} from "express";
import morgan from "morgan";
import { connectDB } from "./src/lib/db";
import { todoRouter } from "./src/routes/todoRoutes";
import { authRouter } from "./src/routes/authRoutes";
import { userRouter } from "./src/routes/userRoutes";
import { adminRouter } from "./src/routes/adminRoutes";

const app = express();
const port = process.env.PORT || 4001;

//## Einstellung eintragegen
app.use(express.json());
app.use(morgan("dev"));

/* // ##
app.get("/", (request: Request, response: Response, next: NextFunction) => {
  response.status(200).json({ mgs: " Wir lernen backend !" });
});
 */
// ##
app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ mgs: " Wir lernen backend !" });
});

//## Routes an den Server anmelden
app.use("/api/todos", todoRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/admin", adminRouter);

//## Server starten + Datenban

const main = async () => {
  try {
    await connectDB();
    app.listen(port, () =>
      console.log(`✅ Server is runnig in port:localhost:${port} `),
    );
  } catch (error) {
    console.error(" Fehler beim Starten der Main-Funktion");
    process.exit();
  }
};
main();
