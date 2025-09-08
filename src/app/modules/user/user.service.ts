import { IAuthProvider, IUser } from "./user.interface";
import { User } from "./user.modle";
import { AppError } from "../../errorHelper/appError";
import httpStatus from "http-status-codes";
import bcryptjs from "bcryptjs";

const createdUser = async (payload: Partial<IUser>) => {
  const { email, password, ...rest } = payload;

  const isUserExist = await User.findOne({ email });

  if (isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "user Already exist");
  }

  const hasPassword = await bcryptjs.hash(password as string, 10);

  const authProvider: IAuthProvider = {
    provider: "credential",
    providerid: email as string,
  };

  const user = await User.create({
    email,
    password: hasPassword,
    auth: [authProvider],
    ...rest,
  });

  return user;
};

const getAllUser = async () => {
  const users = await User.find({});
  const totalUser = await User.countDocuments();

  return {
    data: users,
    meta: {
      total: totalUser,
    },
  };
};

export const userServices = {
  createdUser,
  getAllUser,
};

//First Service Second Controller
