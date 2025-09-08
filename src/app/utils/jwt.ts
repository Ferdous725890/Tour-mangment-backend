import { JwtPayload, SignOptions } from "jsonwebtoken";
import jwt from "jsonwebtoken";

export const generateToken = (
  payload: JwtPayload,
  secrect: string,
  expiresIn: string
) => {
  const token = jwt.sign(payload, secrect, {
    expiresIn,
  } as SignOptions);

  return token;
};

export const verifyToken = (token: string, secrect: string) => {
  const verifyToken = jwt.verify(token, secrect);

  return verifyToken;
};
