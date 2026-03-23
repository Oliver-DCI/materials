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
import { errorHandler } from "./src/middleware/errorHandler";
import { userRouter } from "./src/routes/userRoutes";
import cors from "cors";
const app = express();
const port = process.env.PORT || 4001;

app.use(
  cors({
    origin: "http://localhost:5173", // URL deines Vite-Frontends
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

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
  res.status(200).json({ mgs: " Wir lernen backend  Sandra!" });
});

//## Routes an den Server anmelden
app.use("/api/todos", todoRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

// ## Errorhandler
app.use(errorHandler);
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

/* 
"username": "test3",
  "email":"test3@test.de",
  "password": "A123456!a",
*/
