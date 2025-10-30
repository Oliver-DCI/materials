import type { Request, Response, NextFunction } from "express";
import type { Todo } from "../types/todo";
import { v4 as uuidv4 } from "uuid";
import { loadTodo, writeAllTodos } from "../service/db";
import CreateHttpError from "http-errors";

// ## Laden wir unsere Todos
let todos: Todo[] = loadTodo();
//------------------------------
// Todos: READ: GET/
//-------------------------------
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

//----------------------
// Create Todo: POST
//--------------------------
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
      // return next(CreateHttpError(400, "Title ist erforderlich"));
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

//---------------------
// Delete Todo: DELETE
//-----------------------
export const deleteTodo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const todoId = req.params.id;

    // findIndex(): todoIndex :=10 oder -1: Dieser Index gibt es nicht
    const todoIndex = todos.findIndex((item) => item.id === todoId);

    if (todoIndex === -1) {
      throw CreateHttpError(404, "Das Todo wurde nicht gefunden");
    }
    todos.splice(todoIndex, 1);
    await writeAllTodos(todos);
    return res.json();
  } catch (error) {
    next(error);
  }
};

//---------------------
// Update Todo: PATCH/:id
//-----------------------
export const updateTodo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // ## 1. TodoId holen aud der URL
    const todoId = req.params.id;
    const todoIndex = todos.findIndex((item) => item.id === todoId);

    // ## 2. existiert Todo? (404 Not Found) Prüfung
    if (todoIndex === -1) {
      throw CreateHttpError(404, "Todo nicht gefunden.");
    }

    // ### 3. Abruf des Todo (Assertion)
    const todoToUpdate = todos[todoIndex] as Todo;
    const update = req.body;

    // ## 4. Validierung title
    if (update.title !== undefined) {
      if (
        typeof update.title !== "string" ||
        update.title.trim().length === 0
      ) {
        // ## 4.1 Falls title im Body, falsche Einagben bekommt
        throw CreateHttpError(400, "Titel muss ein nicht-leerer String sein.");
      }
      todoToUpdate.title = update.title.trim();
    }

    // ## 5. Validierung completed
    if (update.completed !== undefined) {
      if (typeof update.completed !== "boolean") {
        throw CreateHttpError(
          400,
          "Completed muss ein boolescher Wert (true/false) sein."
        );
      }
      todoToUpdate.completed = update.completed;
    }

    // ## 6. aktualisieren  und  speichern
    const updateTodo = { ...todos[todoIndex], ...req.body };
    todos[todoIndex] = updateTodo;

    await writeAllTodos(todos);

    // ## 7. Erfolreiche Update
    return res.status(200).json(todoToUpdate);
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
