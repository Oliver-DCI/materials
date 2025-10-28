// ## Das ist nur die Endpointe
import { Router } from "express";
import { createTodo, getTodos } from "../controllers/todoController";

const router = Router();

router.get("/", getTodos);
router.post("/", createTodo);
//router.put()
//router.proppatch()
export default router;
