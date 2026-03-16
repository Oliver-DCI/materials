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
    const { username, email, password } = req.body;
    if (!email || !username || !password) {
      throw CreateHttpError(400, "Fehlenden einige Daten");
    }
    const existingUser = await User.findOne({
      where: { email },
    });

    // ## Check nach der Email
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
    // ### 1. req.body
    const { email, password } = req.body;
    if (!email || !password) {
      throw CreateHttpError(400, "Password und E-mail sidn erforderlich");
    }
    // ... SELECT email from users WHERE email = 'hasi@test.de'
    // ## 2. User in der Datenbank suchen
    const user = await User.findOne({
      where: { email },
    });

    // ## 3. Sicherheits-Check für fehlgeschlagene Logins
    if (!user) {
      throw CreateHttpError(409, "Password oder E-mail ist falsch");
    }

    // ## Pasword vergleichen
    // ## Wohnungstür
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

// ### Aufgabe 1
export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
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
  } catch (error) {
    console.error("Fehler beim CreateUser", error);
    next(error);
  }
};
