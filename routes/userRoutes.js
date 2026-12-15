import { Router } from "express";
import * as userController from "../controller/usercontrollers.js";

const userRouter = Router();

userRouter.post("/new", userController.createaccount);
userRouter.post("/login", userController.login);

export default userRouter;