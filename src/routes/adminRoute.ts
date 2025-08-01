import express from "express";
import {
  createCourseHandler,
  deleteCourseHandler,
  getCourses,
  loginHandler,
  signupHandler,
  updateCourseHandler,
} from "../controllers/admin";
import { adminLoginMiddleware } from "../middleware/adminMiddleware";

export const adminRouter = express.Router();

adminRouter.route("/signup").post(signupHandler);
adminRouter.use(adminLoginMiddleware);
adminRouter.route("/login").get(loginHandler);
adminRouter.route("/create").post(createCourseHandler);
adminRouter.route("/update").put(updateCourseHandler);
adminRouter.route("/delete").delete(deleteCourseHandler);
adminRouter.route("/courses").get(getCourses);
