import { type NextFunction, type Request, type Response } from "express";
import CreateHttpError from "http-errors";
import User from "../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET || "ich-laufe-weg-200";

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ## 1. Daten wird aus req.body geholt.
    const { username, email, password } = req.body;
    if (!email || !username || !password) {
      throw CreateHttpError(400, "Fehlenden einige Daten");
    }

    // ## 2. Hir wird nach der E-mail geprüft.
    const existingUser = await User.findOne({
      where: { email },
    });

    // ## 2.1 Check nach der Email
    if (existingUser) {
      throw CreateHttpError(409, "Email ist bereist vorhanden");
    }
    // ## User erstellen
    const newUser = await User.create({
      username,
      email,
      password,
      role: "user",
    });
    res.status(201).json({ msg: "successfully", newUser });
  } catch (error) {
    console.error("Fehler beim CreateUser", error);
    next(error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ### 1. Email und Password werdern aus  req.body geholt.
    const { email, password } = req.body;
    if (!email || !password) {
      throw CreateHttpError(400, "Password und E-mail sind erforderlich");
    }
    // ... SELECT email from users WHERE email = 'hasi@test.de'
    // ## 2. User in der Datenbank suchen
    const user = await User.findOne({
      where: { email },
    });

    // ## 3. Sicherheits-Check für fehlgeschlagene Logins
    if (!user) {
      throw CreateHttpError(401, "Du bist nicht autorisiert");
    }

    // ## Pasword vergleichen
    // ## Wohnungstür compare(req.body, aus der DB)
    const isPasswordOk = await bcrypt.compare(password, user.password);

    if (!isPasswordOk) {
      throw CreateHttpError(401, "Passwortd oder E-mail ist falsch");
    }

    // ## 4. JWT erstellen
    // ### Payload erstellen
    const payload = {
      sub: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    // ### Token signieren
    const token = jwt.sign(payload, secretKey, { expiresIn: "1h" });

    // ## Token schicken füs Frontend
    return res.json({
      msg: "Login erfolgreich",
      token: token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Fehler beim CreateUser", error);
    next(error);
  }
};

//## UpdateUser
/**
 *
 * @param req
 * @param res
 * @param next
 * @returns
 */
export const UpdateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    // ## 1. Ist valid die Id?
    if (isNaN(Number(id))) {
      throw CreateHttpError(400, "Diese Id ist ungültig");
    }

    const user = await User.findByPk(Number(id));
    // Nur überschreiben, wenn die Werte auch im Body vorhanden sind

    if (!user) {
      throw CreateHttpError(404, "User wurde nicht gefunden");
    }

    user?.set(req.body);
    // 5. Speichern
    await user.save();

    // 6. Response (Passwort oder sensible Daten sollten niemals im 'user' Objekt zurückgehen)
    return res.json({
      msg: "Profil erfolgreich aktualisiert",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Fehler beim UpdateUser:", error);
    next(error); // Wichtig für das zentrale Error-Handling
  }
};

// ### Aufgabe 1
export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (isNaN(Number(id))) {
      throw CreateHttpError(400, "Die ID ist ungültig");
    }

    const findUser = await User.findByPk(Number(id));

    if (!findUser) {
      throw CreateHttpError(404, "User wurde nicht gefunden");
    }
    
    res.json(findUser);
  } catch (error) {
    console.error("Fehler beim CreateUser", error);
    next(error);
  }
};

// ## Aufgabe 2
export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.json(await User.findAll());
  } catch (error) {
    console.error("Fehler beim CreateUser", error);
    next(error);
  }
};
