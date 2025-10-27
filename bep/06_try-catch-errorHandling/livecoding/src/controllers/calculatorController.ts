import express from "express";
import type { Response, Request, NextFunction } from "express";
import type { Number } from "../types/typeNumber.ts";
import CreateHttpError from "http-errors";

// ## Ab Sofort
// ## 1. Async:
// ## 2. req: Request <{}, {}, Number>
// ## 3.  try- catch
// ## 4. next(error),
export const getSumofNumbers = async (
  req: Request<{}, {}, Number>,
  res: Response,
  next: NextFunction
) => {
  // ## 1. Destrukturierung
  const { number1, number2 } = req.body;
  try {
    // ## 2. Explizite Prüfung der Werten
    if (
      isNaN(number1) ||
      isNaN(number2) ||
      typeof number1 !== "number" ||
      typeof number2 !== "number"
    ) {
      /*
    // ## Bis Jetzt  
     return res.status(400).json({
        mgs: "Die Werte wurden nicht gefunden oder sind keine Zahlen",
      }); 
      */
      //
      // ## Ab sofort werden wir dieser Code verwenden.
      throw CreateHttpError(
        400,
        "Die Werte wurden nicht gefunden oder sind keine Zahlen"
      );
      // Das kann man auch verwenden
      /* return next(
        CreateHttpError(
          400,
          "Die Werte wurden nicht gefunden oder sind keine Zahlen"
        )
      ); */
    }
    const result: number = number1 + number2;
    return res.status(200).json({
      msg: "successfully",
      Result: `die Summe von ${number1} und ${number2} ergibt: ${result}`,
    });
  } catch (error) {
    /* console.error("Fehler", error.status);
    res.status(500).json({msg: "Server Error"})
   */
    next(error);
  }

  /* const { number1, number2 } = req.body;
  // const number1: Number = req.body.number1;
  //const number2: Number = req.body.number2; 
  

  // ##
  if (isNaN(number1) || isNaN(number2)) {
    return res.status(400).json({ msg: " Bitte gnur Zahlen ein" });
  }

  //## Logig, wenn beides Zahlen sind, dann kann man addieren
  let result: number = number1 + number2;

  // ##
  return res.status(200).json({
    msg: `Die Summe der Zahlen  ${number1} und ${number2} ist: ${result}`,
  }); */
};

// ==============================
export const getMultiplyofNumbers = (req: Request, res: Response) => {
  /* const { number1, number2 } = req.body;

  // ##
  if (isNaN(number1) || isNaN(number2)) {
    return res.status(400).json({ msg: " Bitte gint nur Zahlen ein" });
  }

  //## Logik, wenn beides Zahlen sind, dann kann man  multiplizieren
  let result: number = number1 * number2;

  // ##
  return res.status(200).json({
    msg: `Die Summe der Zahlen  ${number1} und ${number2} ist: ${result}`,
  }); */
};
