import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../controllers/todoControllers";

export const todoRouter = Router();

todoRouter.post("/", createTodo); // Todo erstellen
todoRouter.get("/", getTodos); // Todos anzeigen
todoRouter.put("/:id", updateTodo); // Todo aktualisieren
todoRouter.delete("/:id", deleteTodo); // Todos löschen
