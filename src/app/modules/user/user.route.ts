/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response, Router } from "express";
import { userController } from "./user.controller";
import { createdUserSchema } from "./userValidation";
import { validateRequest } from "../../middleware/validateRequest";
import jwt, { JwtPayload } from "jsonwebtoken";
import { AppError } from "../../errorHelper/appError";
import { Role } from "./user.interface";
import { verifyToken } from "../../utils/jwt";
import { envVars } from "../../config/env";

const router = Router();

const checkAtuh = (...authRole: string[]) =>async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken = req.headers.authorization;

      if (!accessToken) {
        throw new AppError(403, "No Resived Access Token ");
      }

      const verifyedToken = verifyToken(
        accessToken,
        envVars.JWT_ACCESS_SECRECT
      );
      console.log(verifyToken);

      if (!verifyToken) {
        throw new AppError(403, "Token Not Verifyed ");
      }

      // ADMIN

      if ((verifyToken as JwtPayload).role !== Role.ADMIN) {
        throw new AppError(403, "Your Are Note Permited To View This Route");
      }

      next();
    } catch (error) {
      next(error);
    }
  }




  // ✅ Routes
  router.post("/register",validateRequest(createdUserSchema),userController.createduser
  );
router.get("/all-user",checkAtuh ,userController.getAllUser
);

export const userRoutes = router;
