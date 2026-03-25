import express, { type Request, type Response } from "express";
import { User, VerificationCode } from "./models/User";
import cors from "cors";
import bcrypt from "bcryptjs";
import { connectDB } from "./db/connectDB";
import { sendVerificationCode } from "./helpers/sendVerification";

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
        return res
          .status(400)
          .json({ msg: "Füge alle Felder Inputfelder ein !" });
      }
      // ## 1. Prüfen, ob User schon existiert
      const existUser = await User.findOne({ where: { email } });
      if (existUser) {
        return res
          .status(400)
          .json({ error: "Diese E-Mail wird bereits verwendet." });
      }

      // 2. ## In DB speichert wir Sequelize
      const user = await User.create({
        email,
        password,
        username,
      });

      // ### code:
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const  expiresAt = new Date(Date.now() + 10 * 60000)
      //### Model

      await VerificationCode.create({
        code,
        userId: user.id,
        expiresAt: expiresAt
      });
      // ### Funktion
      // await sendVerificatonCode(email: string, code: string)
      await sendVerificationCode(email, code);

      res.status(201).json({ msg: "Prüfe die Link für die Verifizierung", user: user });
    } catch (error) {
      console.log("fehler beim Registrieren", error);
      res.status(500).json({ error: " Fehler dbei der Regstrierung" });
    }
  });

  //#### VERYFY : POST
  app.post("/api/auth/verify", async (req: Request, res: Response) => {
    const { email, code } = req.body;
    try {
      if (!email || !code) {
        return res
          .status(400)
          .json({ msg: "Email oder Code ist nicht angekommen" });
      }
      // ## finden eines Users mittels einer Email
      const user = await User.findOne({
        where: { email },
        include: [VerificationCode],
      });

      // ## Ist  der User in de DB
      if (!user) {
        return res.status(401).json({ msg: "Der User ist nicht gefunden " });
      }

      // ## check Code
      const savedCode = user.VerificationCode;
      //console.log("savedCode", savedCode);
      //console.log("savedCode-Code", savedCode?.code);

      if (!savedCode || savedCode.code !== code) {
        return res
          .status(400)
          .json({ msg: "Der Code wurde nicht gefunden  oder ist ungültig" });
      }

      //### Prüfen, ob der Code noch gültig ist
      // 10?: OK: false
      if (new Date() > savedCode.expiresAt) {
        await savedCode.destroy();
        return res.status(400).json({ msg: "Der Code ist abgelaufen" });
      }

      user.isVerified = true;
      await user.save();
      await savedCode.destroy();

      res.json({ msg: "Deine Email wurde verifiziert!, danke" });
    } catch (error) {
      console.error("Fehler bei der Sendung der Verifierung");
      res.status(500).json({ error: "Fehler bei der Verifizierung" });
    }
  });

  // ######### LOGIN: POST
  app.post("/api/auth/login", async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
      // ## 1- User suchen in der DB
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(401).json({ error: "Zugangsdaten falsch" });
      }

      // ## 2. Prüfen, ob der Account verifiziert ist
      // isVerified = true,
      if (!user.isVerified) {
        return res.status(403).json({
          error: "Email wurde  nicht verifiziert",
          msg: "Bitte verifiziere erst deine Email, um dich einloggen",
        });
      }

      // ## 3. Check Passwort
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ msg: "Zugangsdaten falsch" });
      }

      // ## 4. response
      res.json({
        message: "Login erfolgreich!",
      });
    } catch (error) {
      console.error("Fehler beim Einloggen ", error);
      res.status(500).json({ error: "Fehler bei Einloggen" });
    }
  });

  app.listen(port, () => {
    console.log(`Server is running on port  http://localhost:${port}`, "✅");
  });
}

start();
