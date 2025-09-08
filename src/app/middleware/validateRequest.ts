/* eslint-disable no-console */

import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";   // ✅ ঠিক করা import


// ✅ validateRequest middleware
export const validateRequest =
  (ZodSchema: ZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {


      req.body = await ZodSchema.parseAsync(req.body);




    //   console.log(req.body, "Zod Request Body ------------------");

      next();
    } catch (error) {
      console.log(error);
      next(error);
    }
  };
