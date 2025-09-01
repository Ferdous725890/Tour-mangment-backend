import { Types } from "mongoose";


export enum Role {
    SUPER_ADMIN = "SUPER_ADMIN",
    ADMING = "ADMING",
    USER = "USER",
    GUIDE = "GUID"
}

export enum isActive {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    BLOCKED = "BLOCKED"
}

export interface IAuthProvider {
    provider : string
    providerid : string
}

export interface IUser {
    name : string;
    email : string;
    password ? : string;
    phone ? : string;
    picture ? : string;
    address ? : string;
    isDeleted ? : string;
    isActive ? : isActive;
    isVerified ? : string;
    role : Role;
    auth :IAuthProvider[]
    booking ?: Types.ObjectId[]
    guide ? : Types.ObjectId[]
}