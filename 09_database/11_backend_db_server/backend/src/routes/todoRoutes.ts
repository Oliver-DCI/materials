import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  getTodo,
  getTodos,
  updateTodo,
} from "../controllers/todoControllers";

export const todoRouter = Router();

todoRouter.post("/", createTodo); // Todo erstellen
todoRouter.get("/", getTodos); // Todos anzeigen

todoRouter.get("/:id", getTodo); // Ein Todo anzeigen
todoRouter.put("/:id", updateTodo); // Todo aktualisieren
todoRouter.delete("/:id", deleteTodo); // Todos löschen
