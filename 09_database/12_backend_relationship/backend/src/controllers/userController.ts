import { type NextFunction, type Request, type Response } from "express";
import CreateHttpError from "http-errors";
import User from "../models/User";
import { Todo } from "../models/index";

// ### Aufgabe 1
export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ## 1. Dies bekommene wir aus JWT, wer bist?
    const userId = req.user?.id;
    // ## 1. existiert userId?
    if (!userId) {
      throw CreateHttpError(401, "Nicht autorisiert !");
    }

    // ###
    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      throw CreateHttpError(404, "Benutzer wurde Nicht gefunden");
    }

    res.json(user);
  } catch (error) {
    console.error("Fehler beim CreateUser", error);
    next(error);
  }
};
/**
 *
 * @param req
 * @param res
 * @param next
 */
export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // 1. Alle User aus der Datenbank holen
    const users = await User.findAll({
      // Passwort aus Sicherheitsgründen ausschließen
      attributes: { exclude: ["password"] },
      // Optional: Sortierung nach Erstellungsdatum
      order: [["createdAt", "DESC"]],
    });

    // 2. Erfolgskontrolle im Terminal
    console.log(`Admin ${req.user?.username} hat die User-Liste abgerufen.`);

    // 3. Daten als JSON zurückgeben
    res.status(200).json(users);
  } catch (error) {
    console.error("Fehler beim Abrufen der User-Liste:", error);
    // Wir nutzen hier das Error-Handling deiner Middleware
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
export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ### aus dem JWT
    const userId = req.user?.id;
    if (!userId) {
      throw CreateHttpError(401, "Nicht autorisiert");
    }
     
    const user = await User.findByPk(userId);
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

/**
 * Jeder User kann seine Todos anzeigen lassen.
 * @param req
 * @param res
 * @param next
 */
export const getUserWithTodos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    // ## 2.
    const user = await User.findByPk(Number(id), {
      include: [
        {
          model: Todo,
          as: "todos",
        },
      ],
    });
    if (!user) throw CreateHttpError(404, "User nicht gefunden");

    res.json(user);
  } catch (error) {
    console.error("Fehler beim Lesen der Todos ", error);
    next(error);
  }
};
