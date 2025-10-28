import type { Response, Request, NextFunction } from "express";
import type { Notice } from "../types/typeNotice.ts";
import CreateHttpError from "http-errors";

let notices: Notice[] = [];

export const getNotices = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    //const result = await notices.find();
    // return res.status(200).json({ notices: notices });

    return res.json({ notices: notices });
  } catch (error) {
    next(error);
  }
};

export const createNotice = async (
  req: Request<{}, {}, Notice>,
  res: Response,
  next: NextFunction
) => {
  // ## 1. Destrukturierung
  const { notice } = req.body;
  if (typeof notice === "number") {
    return next(
      CreateHttpError(400, " Der Notizeinhalt darf nur Buchstaben beinhalten")
    );
  }
  try {
    // ## 2. Explizite Prüfung und validiert
    if (!notice || typeof notice !== "string" || notice.trim().length === 0) {
      return next(CreateHttpError(400, " Der Notizeinhalt ist erforderlich "));
    }

    // ## 3. Füge eine neue Notiz hinzu.
    const newNotice: Notice = {
      id: notices.length + 1,
      notice: notice.trim(),
    };

    // ## 4. neue Notiz puschen und speichern
    notices.push(newNotice);

    // ## 5. Erfolreicher Prozess
    return res.status(201).json({
      mgs: "successfully",
      notice: notice,
    });
  } catch (error) {
    next(error);
  }
};
