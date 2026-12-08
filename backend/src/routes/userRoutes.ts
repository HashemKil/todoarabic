import { Router } from "express";
import express from "express";
import { UserController } from "../controller/userControllers";

export const startRouter = (userController : UserController) => {
    const userrouter = Router();

    userrouter.post('/signup', userController.registerUser);

    userrouter.get('/', userController.getUsers);

    userrouter.get('/:id', userController.getUserById);

    userrouter.patch('/:id', userController.updateUser);

    userrouter.delete('/:id', userController.deleteUser);

    return userrouter;

};