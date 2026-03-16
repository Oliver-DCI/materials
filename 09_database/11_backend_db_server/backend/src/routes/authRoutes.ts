import { Router } from "express";
import { createUser, getUser, loginUser } from "../controllers/authController";

export const authRouter = Router();

authRouter.post("/register", createUser);
authRouter.post("/login", loginUser);

/* 
{
  "username": "Tobby",
  "email": "tobby@test.de",
  "password": "A122345A!"
}
*/