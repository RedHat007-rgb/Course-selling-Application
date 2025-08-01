import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connect = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL_REDDY as string);
    console.log("connected to db......");
  } catch {
    throw new Error("Db  connection error");
  }
};
