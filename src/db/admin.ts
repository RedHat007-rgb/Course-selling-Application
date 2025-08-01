import mongoose, { mongo, Mongoose } from "mongoose";

const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  number: {
    type: Number,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

export const adminModel = mongoose.model("Admin", adminSchema);
