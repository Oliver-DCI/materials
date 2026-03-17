import { type NextFunction, type Request, type Response } from "express";
import Todo from "../models/Todo";
import CreateHttpError from "http-errors";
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
    // ## 1. Wir holen uns den Title aus dem Body(req.body)
    const { title } = req.body;

    // ## 2. Hier wird geprüft, ob der Title gesendet wurde.
    if (!title) {
      return res.status(400).json({ msg: "Title ist erforderlich!" });
    }

    // ### 3. Todo wird erstellt.
    const todo = await Todo.create({
      title: title,
    });

    //### 4. Diese Rückmeldung, bitte nicht vergessen, sonst der Server läuft unendlich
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
// ## Todos anzeigen
export const getTodo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (isNaN(Number(id)))
      return res.status(400).json({ msg: "Diese ID ist ungültig" });

    const todo = await Todo.findByPk(Number(id));

    if (!todo) {
      //res.status(404).json({ msg: " Todo wurde nicht gefunden" });
      throw CreateHttpError(404, "Todo wurde nicht gefunden");
    }

    res.json(todo);
  } catch (error) {
    console.error("Fehler beim Lesen der Todos ", error);
    next(error);
  }
};
/**
 *
 * @param req
 * @param res
 * @param next
 */
// ## Todos anzeigen
export const getTodos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.json(await Todo.findAll());
  } catch (error) {
    console.error("Fehler beim Lesen der Todos ", error);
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
// ## Update Todos:= {id, title, completed}
export const updateTodo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // ## 1. Daten holen, aus Thunder Client
  const { id } = req.params;
  const { title, completed } = req.body;
  try {
    //## 1. Prüfen wir ob, die Id gültig ist (Validerung)
    // ## isNaN
    // ## Number(id)
    if (isNaN(Number(id)))
      return res.status(400).json({ msg: "Diese ID ist ungültig" });

    //## 2. Prüfen wir, ob das Objekt per Primary Key existiert
    const todo = await Todo.findByPk(Number(id));
    // todo.title
    // todo.completed
    if (!todo)
      return res.status(404).json({ msg: "Todo wurde nicht gefunden" });

    // ## 3. Jetz können wir die Änderung übernehmen
    // ## Sie übernimmt nur Werte, die nicht 'undefined' sind.
    todo.set({ title, completed });

    await todo.save();
    res.status(201).json({ msg: "successfully" });
  } catch (error) {
    console.error("Fehler beim Lesen der Todos ", error);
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
export const deleteTodo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  try {
    //## 1. Prüfen wir ob, die Id gültig ist (Validerung)
    // ## isNaN
    // ## Number(id)
    if (isNaN(Number(id)))
      return res.status(400).json({ msg: "Diese ID ist ungültig" });

    await Todo.destroy({
      where: { id },
    });
    res.status(201).json({ msg: "successfully" });
  } catch (error) {
    console.error("Fehler beim Löschen der Todos ", error);
    next(error);
  }
};
