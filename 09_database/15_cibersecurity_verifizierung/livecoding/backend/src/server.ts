import express, { type Request, type Response } from "express";
import { User } from "./models/User";
import cors from "cors";
import bcrypt from "bcryptjs";
import { connectDB } from "./db/connectDB";

const app = express();
const port = process.env.PORT || 3600;

app.use(
  cors({
    origin: "http://localhost:5173", // URL deines Vite-Frontends
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ msg: "Hallo Server" });
});

async function start() {
  await connectDB();

  //#### REGISTER: POST
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    const { email, password, username } = req.body;

    try {
      if (!email || !password || !username) {
        return res.status(400).json({ msg: "Trage alle Felder ein !" });
      }
      // ## 1. Prüfen, ob User schon existiert
      const existUser = await User.findOne({ where: { email } });
      if (existUser) {
        return res
          .status(400)
          .json({ error: "Diese E-Mail wird bereits verwendet." });
      }

      // 2. ## In DB speichert wir SEquelize
      const user = await User.create({
        email,
        password,
        username,
      });

      res.json();
    } catch (error) {
      console.log("fehler beiem Registriren", error);
    }
  });

  //#### VERYFY : POST
  app.post("/api/auth/login", async (req: Request, res: Response) => {});

  // ######### LOGIN: POST
  app.post("/api/auth/login", async (req: Request, res: Response) => {
    const { email, password } = req.body;

    // ## 1- User suchen in der DB
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ error: "Zugangsdaten falsch" });
    }

    // ## 2. Prüfen, ob der Account verifiziert ist

    // ## 3. Check Passwort
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Zugangsdaten falsch" });
    }

    // ## 4. response
    res.json({
      message: "Login erfolgreich!",
    });
  });

  app.listen(port, () => {
    console.log(`Server is running on port  http://localhost:${port}`, "✅");
  });
}

start();
