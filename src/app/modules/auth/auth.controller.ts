/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express"
import { catchAsync } from "../../utils/catchAsync"
import { sendResponse } from "../../utils/sendResponse"
import httpStatus from "http-status-codes"
import { authService } from "./auth.service"


const credentialLogin = catchAsync( async (req : Request, res: Response, next : NextFunction) =>{


  const loginInfo = await authService.credentialLogin(req.body)
  console.log(loginInfo, "login Info");





    sendResponse(res, {
      statusCode : httpStatus.OK,
      success : true,
      message  : "User Login Successfully",
      data : loginInfo

    })
})

export const authController = {
    credentialLogin
}