import { type NextFunction, type Request, type Response } from "express";
import { Todo, User } from "../models/index";
import CreateHttpError from "http-errors";

// ############ Todo logik #######################

/**
 *
 * @param req
 * @param res
 * @param next
 * @returns
 */
export const createTodo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ## Wir holen und den Title aus dem Body
    const { title } = req.body;
    // ## (req.user as any).id || (req.user as any).sub;

    const userId = req.user?.id;

    // ## 2. Hier wird geprüft, ob der Title gesendet wurde.
    if (!title) {
      return res.status(400).json({ msg: "Title ist erforderlich!" });
    }
    const todo = await Todo.create({
      title: title,
      user_id: userId,
    });

    //### Dies vergessen, sonst der Server läuft unendlich
    return res.status(201).json({ msg: "successfully ", todo: todo });
  } catch (error) {
    console.error("Fehler beim Estellen des Todos", error);
    next(error);
  }
};


/**
 *
 * @param req
 * @param res
 * @param next
 */
export const updateTodo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // ## 1. userId aus dem Request: JWT
  const userId = req.user?.id; //(req.user as any).id || (req.user as any).sub;
  const { id } = req.params;
  try {
    //## 1. Prüfen wir ob, die Id gültig ist (Validerung)

    if (!userId || isNaN(Number(id))) {
      throw CreateHttpError(400, "Die ID ist ungültig");
    }
    //return res.status(400).json({ msg: "Diese ID ist ungültig" });

    //## 2. Prüfen wir, ob das Objekt Todo existiert
    const todo = await Todo.findOne({
      where: { id: id, user_id: userId },
    });
    // todo.title
    // todo.completed
    if (!todo) throw CreateHttpError(404, "Todo nicht gefunden");

    //## 3. Jetz können wir die Änderung übernehmen
    todo.set(req.body);
    //### save
    await todo.save();
    res.json({ msg: "successfully" });
  } catch (error) {
    console.error("Fehler beim Update des Todos ", error);
    next(error);
  }
};

/**
 *
 * @param req
 * @param res
 * @param next
 */
export const deleteTodo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  const userId = req.user?.id;
  try {
    //## 1. Prüfen wir ob, die Id gültig ist (Validerung)
    if (!userId || isNaN(Number(id))) {
      throw CreateHttpError(400, "Ungültige Benutzer-Id oder Todo_id");
    }

    //## 2. Prüfen wir, ob das Objekt Todo existiert
    const deletedTodo = await Todo.destroy({
      where: { id, user_id: userId },
    });
    if (deletedTodo === 0) {
      throw CreateHttpError(404, "Todo nicht gefunden, oder keinen Zugriff");
    }

    res.status(200).json({ msg: "successfully" });
  } catch (error) {
    console.error("Fehler beim Löschen der Todos ", error);
    next(error);
  }
};
/**
 * 
 * @param req 
 * @param res 
 * @param next 
 * @returns 
 */
export const getMyTodos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ## 1. Die ID des eingeloggten Users aus dem Token (req.user) holen
    const userId = req.user?.id;

    if (!userId) {
      throw CreateHttpError(
        401,
        "Nicht autorisiert.",
      );
    }

    // 2. Nur die Todos suchen, die zu dieser user_id gehören
    const todos = await Todo.findAll({
      where: { user_id: userId },
     
    });

    // 3. Ergebnis zurückgeben
    return res.json(todos);
  } catch (error) {
    console.error("Fehler beim Abrufen der eigenen Todos:", error);
    next(error);
  }
};

/**
 * 
 * @param req 
 * @param res 
 * @param next 
 */
export const getAllTodosAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // ## 2.
    const todos = await Todo.findAll({
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "username", "email", "role"],
        },
      ],
    });
    res.json(await Todo.findAll());
  } catch (error) {
    console.error("Fehler beim Lesen der Todos ", error);
    next(error);
  }
};
