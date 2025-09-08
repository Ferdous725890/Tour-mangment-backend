/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { userServices } from "./user.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { User } from "./user.modle";


// const createduser = async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const user = await userServices.createdUser(req.body);

//     res.status(httpStatus.CREATED).json({
//       message: "User Created Successfully ",
//       user: user,
//     });
//   } catch (err: any) {
//     console.log(err);
//     next(err);
//   }
// };


const createduser = catchAsync(async(req : Request, res : Response, next : NextFunction) =>{
     const user = await userServices.createdUser(req.body);

     sendResponse(res, {
      statusCode : httpStatus.CREATED,
      success : true,
      message  : "User Created Successfully",
      data : user

    })

})



const getAllUser = catchAsync( async (req : Request, res: Response, next : NextFunction) =>{
      const result = await userServices.getAllUser()

    sendResponse(res, {
      statusCode : httpStatus.OK,
      success : true,
      message  : "user Retrive Successfully",
      data : result.data,

    })
})
export const userController = {
  createduser,
  getAllUser
};
