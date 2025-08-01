import { Request, Response } from "express";
import { userModel } from "../db/user";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();
export const loginHandler = (req: Request, res: Response) => {
  res.send("in user login handler");
};

export const signupHandler = async (req: Request, res: Response) => {
  try {
    const { name, email, number, password } = req.body;
    const passwordHash = await bcrypt.hash(
      password,
      parseInt(process.env.SALT_ROUNDS!)
    );
    const newUser = await userModel.create({
      name,
      email,
      number,
      password: passwordHash,
    });
    res.status(200).json(newUser);
  } catch (error) {
    res.json({
      error,
    });
  }
};

export const courseHandler = (req: Request, res: Response) => {
  res.send("all courses");
};

export const purchaseHandler = (req: Request, res: Response) => {
  res.send("in purchses");
};
export const getAllPurchases = (req: Request, res: Response) => {
  res.send("in allpurchses");
};
