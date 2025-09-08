/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import express, { NextFunction, Request, Response, } from "express";
import cors from "cors";
import { globalErrorHandelar } from "./app/middleware/globalErrorHandelar";
import httpStatus from "http-status-codes"
import { NotFound } from "./app/middleware/notFound";
import router from "./app/Routes";
const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1", router);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome To Tour Management System ",
  });
});

app.use(globalErrorHandelar)

app.use(NotFound)


export default app;
