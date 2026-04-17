import express from "express";
import {
  getUserById,
  getUserResumes,
  loginUser,
  registeredUser,
} from "../controllers/userController.js";
import protect from "../middlewares/authMiddleware.js";
import { forgotPassword, resetPassword } from "../controllers/passwordController.js";

const userRouter = express.Router();

userRouter.post("/register", registeredUser);

userRouter.post("/login", loginUser);

userRouter.get("/data", protect, getUserById);

userRouter.get("/resumes", protect, getUserResumes);

userRouter.post("/forgot-password", forgotPassword);

userRouter.post("/reset-password/:token", resetPassword);

export default userRouter;