import type { Request, Response, NextFunction } from "express";
import type { Todo } from "../types/todo";
import { v4 as uuidv4 } from "uuid";
import { loadTodo, writeAllTodos } from "../service/db";
import CreateHttpError from "http-errors";

// ## Laden wir unsere Todos
let todos: Todo[] = loadTodo();

// READ: GET
export const getTodos = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await loadTodo();
    return res.json({ todos: data });
  } catch (error) {
    next(error);
  }
};

export const createTodo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title } = req.body;

    if (typeof title !== "string") {
      throw CreateHttpError(400, "Der Title darf nur aus Buchstaben bestehen");
      /* return next(
        CreateHttpError(400, "Der Title darf nur Buchstaben entahlten")
      ); */
    }

    if (!title || title.trim().length === 0) {
      throw CreateHttpError(400, "Title ist erforderlich");
      //return res.status(400).json({ msg: "Title ist erforderlich" });
    }

    // ## Jetzt bauen wir unser Todo-Objekt
    const newTodo: Todo = {
      id: uuidv4(),
      title: title,
      completed: false,
    };

    // ## pushen und speichern
    todos.push(newTodo);
    await writeAllTodos(todos);
    return res.status(201).json({
      msg: "successfully",
      newTodo: newTodo,
    });
  } catch (error) {
    next(error);
  }
};
/* 
const getTodos = async(req:Request, res:Response, next: NextFunction) =>{
try {
   
} catch (error) {
 next(error)   
}
}
*/
