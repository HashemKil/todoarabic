import { Request, Response } from "express";
import * as userService from "../services/userService"
import express from "express";
import { MakeUserInput, UpdateUser } from "../types/user";
import { UserService } from "../services/userService";
//make class and inject inside it the service


export class UserController{
    private userService:Userservice;
    constructor(userService: UserService){
        this.userService = userService;
    }
     makeuser = async(req: Request, res: Response) => {
        const data: MakeUserInput = req.body;
        const newUser = await this.userService.createUser(data);
        res.status(201).json(newUser);
    }

       getUsers = async(req: Request, res: Response) => {
        const users = await this.userService.getAllUsers();
        res.status(200).json(users);
    }

       getUserById = async(req:Request, res:Response) =>{
        const id = Number(req.params.id);
        const user = await this.userService.getUsersByID(id);
        if(!user){
            res.status(404).json({message:"invalid"});
            return;
        }
        res.status(200).json(user);
    }

       updateUser = async(req:Request, res: Response)=>{
        const id = Number(req.params.id);
        const data: UpdateUser = req.body;
        const updatedUser = await this.userService.updateUser(id,data);
        if(!updatedUser){
            res.status(404).json({message:"invalid"});
            return;
        }
        res.status(200).json(updatedUser);
    }

       deleteUsers = async(req:Request, res: Response)=>{
        const id = Number(req.params.id);
        const deleted = await this.userService.deleteUsers(id);
        if(!deleted){
            res.status(404).json({message:"invalid"});
            return;
        }
        res.sendStatus(204);
    }
}