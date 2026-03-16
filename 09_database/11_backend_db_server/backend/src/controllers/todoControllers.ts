import { type NextFunction, type Request, type Response } from "express";
import Todo from "../models/Todo";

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
    // ## Wir holen uns den Title aus dem Body(req.body)
    const { title } = req.body;

    // ## Hier wird geprüft, ob der Title gesendet wurde.
    if (!title) {
      return res.status(400).json({ msg: "Der Title muss mitgendet werden!" });
    }
    const todo = await Todo.create({
      title: title,
    });

    //### Diese Rückmeldung, bitte nicht vergessen, sonst der Server läuft unendlich
    return res.status(201).json({ msg: "successfully ", todo: todo });
  } catch (error) {
    console.error("Fehler beim Estellen des Todos", error);
    next(error);
  }
};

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
  const { id } = req.params;
  const { title, completed } = req.body;
  try {
    //## 1. Prüfen wir ob, die Id gültig ist (Validerung)
    // ## isNaN
    // ## Number(id)
    if (isNaN(Number(id)))
      return res.status(400).json({ msg: "Diese ID ist ungültigt" });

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
      return res.status(400).json({ msg: "Diese ID ist ungültigt" });

    //## 2. Prüfen wir, ob das Objekt Todo existiert
    const todo = await Todo.findByPk(Number(id));
    // todo.title
    // todo.completed
    if (!todo)
      return res.status(404).json({ msg: "Wir haben kein Todo gefunden" });
    //## Jetz können wir die Änderung übernehmen

    await todo.destroy();
    res.status(201).json({ msg: "successfully" });
  } catch (error) {
    console.error("Fehler beim Löschen der Todos ", error);
    next(error);
  }
};
