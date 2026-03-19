import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  getAllTodosAdmin,
  getMyTodos,
  updateTodo,
} from "../controllers/todoControllers";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";

export const todoRouter = Router();

todoRouter.post("/", authMiddleware, createTodo); // Todo erstellen
todoRouter.get("/me", authMiddleware, getMyTodos); // Todos anzeigen____
todoRouter.get(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  getAllTodosAdmin,
);

todoRouter.put("/:id", authMiddleware, updateTodo); // Todo aktualisieren
todoRouter.delete("/:id", authMiddleware, deleteTodo); // Todos löschen
