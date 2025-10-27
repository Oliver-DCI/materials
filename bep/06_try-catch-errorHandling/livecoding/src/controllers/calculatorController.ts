import express from "express";
import type { Response, Request, NextFunction } from "express";
import type { Number } from "../types/typeNumber.ts";

export const getSumofNumbers = (req: Request, res: Response) => {
  const { number1, number2 } = req.body;
  /* const number1: Number = req.body.number1;
  const number2: Number = req.body.number2; */
  

  // ##
  if (isNaN(number1) || isNaN(number2)) {
    return res.status(400).json({ msg: " Bitte gnur Zahlen ein" });
  }

  //## Logig, wenn beides Zahlen sind, dann kann man addieren
  let result: number = number1 + number2;

  // ##
  return res.status(200).json({
    msg: `Die Summe der Zahlen  ${number1} und ${number2} ist: ${result}`,
  });
};

// ==============================
export const getMultiplyofNumbers = (req: Request, res: Response) => {
  const { number1, number2 } = req.body;

  // ##
  if (isNaN(number1) || isNaN(number2)) {
    return res.status(400).json({ msg: " Bitte gint nur Zahlen ein" });
  }

  //## Logik, wenn beides Zahlen sind, dann kann man  multiplizieren
  let result: number = number1 * number2;

  // ##
  return res.status(200).json({
    msg: `Die Summe der Zahlen  ${number1} und ${number2} ist: ${result}`,
  });
};
