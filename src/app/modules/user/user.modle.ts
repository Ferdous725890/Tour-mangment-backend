import { model, Schema } from "mongoose";
import { IAuthProvider, isActive, IUser, Role } from "./user.interface";


const authProviderSchema = new Schema<IAuthProvider>({
    provider : {type : String, required : true },
    providerid : {type : String, required : true} 
},{
    versionKey : false,
    _id : false
})

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email : {type : String, required : true, unique : true},
  password : {type : String, },
  role :{
    type : String,
    enum : Object.values(Role),
    default : Role.USER
  },
  phone : {type : String},
  picture : {type : String},
  address : {type : String},
  isDeleted : {type : Boolean, default : false},
  isVerified : {type : Boolean, default : false},
  isActive : {
    type : String,
    enum : Object.values(isActive),
    default : isActive.ACTIVE
  },
  auth : [authProviderSchema]
},{
    timestamps : true,
    versionKey : false
});

export const user = model<IUser>("user", userSchema)