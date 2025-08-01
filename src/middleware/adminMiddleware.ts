import { NextFunction, Request, Response } from "express";
import { adminModel } from "../db/admin";
import bcrypt from "bcrypt";

export const adminLoginMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const adminCheck = await adminModel.findOne({ email: email });
    if (!adminCheck) {
      return res.json({
        message: `No user found.PLease signup`,
      });
    }
    const passwordCheck = await bcrypt.compare(password, adminCheck.password);

    if (!passwordCheck) {
      return res.json({
        message: `Wrong password.please try again`,
      });
    }
    req.body = adminCheck;
    next();
  } catch (error) {
    return res.json({
      error,
    });
  }
};
