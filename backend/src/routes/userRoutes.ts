import { Router } from "express";
import { UserController } from "../controller/userControllers";
import { authenticationWare } from "../middleware/authenticationWare";

export const startUserRouter = (userController : UserController) => {
    const userrouter = Router();   

    userrouter.post('/register', userController.register);
    userrouter.post('/login', userController.login);

    userrouter.get('/me', authenticationWare, userController.me);
    userrouter.post('/logout', userController.logout);

    return userrouter;

};