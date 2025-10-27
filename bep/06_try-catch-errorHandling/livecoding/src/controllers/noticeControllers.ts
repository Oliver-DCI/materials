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
    // return res.status(200).json({ notices: notices });
    return res.json({ notices: notices });
  } catch (error) {
    next(error);
  }
};
