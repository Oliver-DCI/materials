import { Router } from "express";
import {
  getMultiplyofNumbers,
  getSumofNumbers,
} from "../controllers/calculatorController.ts";

const router = Router();

router.post("/sum", getSumofNumbers);
router.post("/multiply", getMultiplyofNumbers);

export default router;
