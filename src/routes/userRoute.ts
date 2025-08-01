import express from "express";

import {
  courseHandler,
  getAllPurchases,
  loginHandler,
  purchaseHandler,
  signupHandler,
} from "../controllers/user";
import { userloginMiddleware } from "../middleware/userMiddleware";

export const userRouter = express.Router();
const app = express();

userRouter.route("/signup").post(signupHandler);
userRouter.use(userloginMiddleware);
userRouter.route("/login").get(loginHandler);
userRouter.route("/allcourses").get(courseHandler);
userRouter.route("/purchase/:id").post(purchaseHandler);
userRouter.route("/purchases").get(getAllPurchases);
