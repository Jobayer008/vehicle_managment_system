import { Request, Response } from "express";
import {authService} from "./auth.service";

const signup = async (req:Request, res:Response) => {
  const result = await authService.registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result.rows[0],
  });
};

const signin = async (req:Request, res:Response) => {
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);
// console.log(result.user)
  res.json({
    success: true,
    message: "Login successful",
    data: result,
  });
};
export const authController = {
    signup,signin
}