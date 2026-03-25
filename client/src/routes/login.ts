import { Router } from "express";
import { LoginController } from "../controller/login.js";

export const loginRouter = Router();

const loginController = new LoginController();

loginRouter.get("/", loginController.loginPage);
