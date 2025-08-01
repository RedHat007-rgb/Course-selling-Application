import { Request, Response } from "express";
import { adminModel } from "../db/admin";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();
const salt = parseInt(process.env.SALT_ROUNDS!);

export const createCourseHandler = (req: Request, res: Response) => {
  res.send("in admin create course");
};

export const updateCourseHandler = (req: Request, res: Response) => {
  res.send("in admin update course");
};

export const deleteCourseHandler = (req: Request, res: Response) => {
  res.send("in admin delete course");
};

export const getCourses = (req: Request, res: Response) => {
  res.send("in admin getcourses");
};

export const signupHandler = async (req: Request, res: Response) => {
  try {
    const { name, email, number, password } = req.body;
    const passwordHash = await bcrypt.hash(password, salt);
    const newUser = await adminModel.create({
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

export const loginHandler = async (req: Request, res: Response) => {
  try {
    console.log("inside login handler");
    console.log(req.body);
    const { _id } = req.body;
    console.log(req.body._id);
    const header = await jwt.sign({ _id }, process.env.JWT_SECRET!);
    console.log(header);
    res.setHeader("Authorization", `Bearer ${header}`).json({
      message: "User successfully login",
    });
  } catch (error) {
    res.json({
      error: error,
    });
  }
};
