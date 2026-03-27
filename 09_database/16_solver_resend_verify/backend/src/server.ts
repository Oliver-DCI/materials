import express, { type Request, type Response } from "express";
import { User, VerificationCode } from "./models/User";
import cors from "cors";
import bcrypt from "bcryptjs";
import { connectDB } from "./db/connectDB";
import { sendVerificationEmail } from "./helpers/email";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // URL deines Vite-Frontends
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(express.json());

/**
 * POST: /api/auth/register
 * Erstellt ein neues Benutzerkonto.
 * Payload: { email, password, username } Register
 */
app.post("/api/auth/register", async (req, res) => {
  const { email, password, username } = req.body;

  try {
    // ## 1. Prüfen, ob User schon existiert bzw. E-mail
    const existingUser = await User.findOne({ where: { email } });

    // ### E-mail ist bereits in der DB vorhanden
    if (existingUser) {
      return res.status(400).json({
        error: "Diese E-Mail wird bereits registriert undn verifiziert",
      });
    }

    // ## 2. User In DB anlegen undn speichern,  wie Sequelize
    const user = await User.create({
      email,
      password,
      username,
    });

    // ## 3. Generiere: 6-stelligen Code und die Zeit kann man auch zuweisen,
    // ## dies wurde bereits in der DB ald Default-Wert angelegt.
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // ## 4. Wir estellen den Code für die Verifizierung
    await VerificationCode.create({
      code,
      userId: user.id,
      expiresAt: expiresAt,
    });

    // ## 5. Hier rufen wir unsere MailServer
    await sendVerificationEmail(email, code);
    console.log("🔢 Verifizierungscode erstellt und versendet:", code);

    res.status(201).json({
      message: "Bitte prüfe deine Ethereal-Mails (Link in Server-Konsole).",
      email: user.email,
    });
  } catch (error) {
    console.error("Fehler beim Registrieren:", error);
    res
      .status(500)
      .json({ error: "Interner Serverfehler bei der Registrierung." });
  }
});

/**
 *
 *  Validiert den Registrierungs-Code für einen User { email, code }.
 *  Schaltet den Account bei Erfolg für den Login frei. */

app.post("/api/auth/verify", async (req, res) => {
  const { email, code } = req.body;

  try {
    // ## Sucht den Benutzer anhand der E-Mail und lädt den zugehörigen
    // ## Verifizierungscode via Eager Loading (Join) für den Abgleich.
    // ## @returns {Object|null} User-Instanz mit VerificationCode-Relation

    const user = await User.findOne({
      where: { email },
      // include: [{ model: VerificationCode }],
      include: [VerificationCode],
    });

    // ## // Fehlerbehandlung: Abbruch, falls kein Datensatz zur E-Mail gefunden wurde
    if (!user) {
      return res
        .status(404)
        .json({ message: "User nicht gefunden oder User exiistiert nicht" });
    }

    // ## Code wird verifiziert
    // ## Kein Fehler mehr: TS kennt jetzt .verificationCode
    const savedCode = user.VerificationCode;

    if (!savedCode || savedCode.code !== code) {
      return res
        .status(400)
        .json({ error: "Code ist falsch oder abgelaufen." });
    }

    // ## Check ob Code abgelaufen ist.
    // ## Wenn er abgelaufen ist, wird der Code gelöscht
    if (new Date() > savedCode.expiresAt) {
      await savedCode.destroy();
      return res.status(400).json({ error: "Code abgelaufen" });
    }

    // ## Erfolgreiche Verifizierung:
    // ## 1. Nutzerstatus auf 'verifiziert' setzen (nur das spezifische Feld speichern)
    // ## 2. Einmal-Code aus der Datenbank entfernen (Sicherheitsmaßnahme)
    user.isVerified = true;
    await user.save({ fields: ["isVerified"] }); // Performance-Optimierung durch 'fields'
    await savedCode.destroy(); // Code nach Erfolg löschen

    res.json({ message: "Account erfolgreich verifiziert!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Interner Serverfehler." });
  }
});
/**
 *
 *  Fordert einen neuen Bestätigungscode an, falls der alte abgelaufen oder verloren gegangen ist.
 * Validiert die Existenz des Nutzers und triggert den Mail-Versand.
 *
 * der alte Code wird  in der Datenbank gelöscht oder überschrieben werden.
 */
app.post("/api/auth/resend_verify", async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res.status(400).json({ msg: "Deine E-mail fehlt" });
    }
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({ msg: "Benutzer nicht gefunden" });
    }
    if (user.isVerified) {
      return res
        .status(400)
        .json({ msg: "Dieser Account wurde bereits verifiziert" });
    }

    //## alter code wird gelöscht
    await VerificationCode.destroy({ where: { userId: user.id } });

    //##
    // ## Neuen Code generieren
    const expiresAt = new Date(Date.now() + 10 * 60000); // 10 Min gültig
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    //const newExpiry = new Date(Date.now() + 10 * 60000);

    await VerificationCode.create({
      code: code,
      expiresAt: expiresAt,
      userId: user.id,
    });

    await sendVerificationEmail(email, code);
    console.log(`🔢 Neuer Code für ${email} angefordert: ${code}`);

    res.json({
      success: true,
      message: "Ein neuer Code wurde an deine E-Mail gesendet.",
    });
  } catch (error) {
    console.error("Fehler bei Resend Verify:", error);
    res.status(500).json({ error: "Fehler beim Senden des Codes." });
  }
});
/**
 *  Validiert Benutzer-Credentials und generiert ein Authentifizierungs-Token (JWT).
 *  Payload: { email, password }
 */
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  // 1. User suchen
  const user = await User.findOne({ where: { email } });

  // ## Sicherheits-Check: Falls der User nicht existiert, wird eine generische
  // ## Fehlermeldung (401) gesendet, um das Ausspähen von E-Mails zu verhindern.
  if (!user) {
    return res.status(401).json({ error: "Zugangsdaten falsch" });
  }

  // 2. Prüfen, ob der Account verifiziert ist (Dein neues Feature!)
  if (!user.isVerified) {
    // ## Neuen Code generieren
    const expiresAt = new Date(Date.now() + 10 * 60000); // 10 Min gültig
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    //const newExpiry = new Date(Date.now() + 10 * 60000);

    await VerificationCode.create({
      code: code,
      expiresAt: expiresAt,
      userId: user.id,
    });

    await sendVerificationEmail(email, code);
    console.log(`🔢 Neuer Code für ${email} angefordert: ${code}`);

    return res.status(403).json({
      error: "Nicht verifiziert",
      message: "Bitte bestätige erst deine Email mit dem Code aus Ethereal.",
    });
  }

  // ## 3. Check Passwort
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ msg: "Zugangsdaten falsch" });
  }

  // 4. Erfolg
  res.json({
    message: "Login erfolgreich!",
    user: { email: user.email, username: (user as any).username },
  });
});

async function start() {
  await connectDB();

  console.log("Database ready ✅");

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000", "✅");
  });
}

start();
