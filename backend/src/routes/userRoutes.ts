import { Router } from "express";
import { UserController } from "../controller/userControllers";

export const startUserRouter = (userController : UserController) => {
    const userrouter = Router();

    userrouter.post('/register', userController.register);
    userrouter.post('/login', userController.login);


    return userrouter;

};