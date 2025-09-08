import z from "zod";
import { isActive, Role } from "./user.interface";

export const createdUserSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name must be a string"})
    .min(5, { message: "Name is too short, minimum 5 characters required" })
    .max(100, {
      message: "Name is too long, maximum 100 characters allowed",
    }),

  email: z
    .string({ invalid_type_error: "Email must be a string" })
    .email({ message: "Invalid email address format" }),

  password: z
    .string({ invalid_type_error: "Password must be a string" })
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/, {
      message:
        "Password must include at least 1 uppercase and 1 special character",
    }),

  phone: z
    .string({ invalid_type_error: "Phone must be a string" })
    .regex(/^[0-9]{11}$/, {
      message: "Phone number must be exactly 11 digits",
    })
    .optional(),

  address: z
    .string({ invalid_type_error: "Address must be a string" })
    .min(10, {
      message: "Address is too short, minimum 10 characters required",
    })
    .optional(),
});





export const updateUserSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name must be a string" })
    .min(5, { message: "Name is too short, minimum 5 characters required" })
    .max(100, {
      message: "Name is too long, maximum 100 characters allowed",
    }).optional(),

  password: z
    .string({ invalid_type_error: "Password must be a string" })
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/, {
      message:
        "Password must include at least 1 uppercase and 1 special character",
    }).optional(),

  phone: z
    .string({ invalid_type_error: "Phone must be a string" })
    .regex(/^[0-9]{11}$/, {
      message: "Phone number must be exactly 11 digits",
    })
    .optional(),

    role : z.enum(Object.values(Role)as string[]).optional(),
    isActive : z.enum(Object.values(isActive)as string[]).optional(),
    isDeleted : z.boolean({invalid_type_error :"IsDeleted Must Be True Or False"}).optional(),
    isVerified : z.boolean({invalid_type_error :"isVerified Must Be True Or False"}).optional(),

  address: z
    .string({ invalid_type_error: "Address must be a string" })
    .min(10, {
      message: "Address is too short, minimum 10 characters required",
    })
    .optional(),
});
