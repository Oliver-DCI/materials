import { Router } from "express";
import {
  getMultiplyOfNumbers,
  getSumofNumbers,
} from "../controllers/calculatorController.ts";

const router = Router();

router.post("/sum", getSumofNumbers);
router.post("/multiply", getMultiplyOfNumbers);

export default router;
