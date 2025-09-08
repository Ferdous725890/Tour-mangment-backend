import { AppError } from "../../errorHelper/appError"
import { IUser } from "../user/user.interface"
import { User } from "../user/user.modle"
import httpStatus from "http-status-codes"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"
import { generateToken } from "../../utils/jwt"
import { envVars } from "../../config/env"
const credentialLogin = async(payload : Partial<IUser>) =>{
    const {email, password} = payload

    const isUserExist = await User.findOne({email})
    console.log(isUserExist, "is user exist from auth");

    if(!isUserExist){
        throw new AppError(httpStatus.BAD_GATEWAY, "Email Dose Not Exist")
    }

    const jwtPayload = {
        userId : isUserExist._id,
        email : isUserExist.email,
        role : isUserExist.role
    }

    const accessToken = generateToken(jwtPayload, envVars.JWT_ACCESS_SECRECT, envVars.JWT_ACCESS_EXPIRES)
    

    const passwordMatch = bcryptjs.compare(password as string, isUserExist.password as string)

    console.log(passwordMatch, "mathc password form Auth ");

    if(!passwordMatch){
        throw new AppError(httpStatus.BAD_REQUEST, "Incourect Password ")
    }



    return {
accessToken
    }


}

export const authService = {
    credentialLogin
}