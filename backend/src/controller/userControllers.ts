import { Request, Response } from "express";
import { RegisterInput, LoginInput } from "../types/user";
import { UserService } from "../services/userService";
import { AuthenticationRequest } from "../middleware/authenticationWare";
//make class and inject inside it the service


export class UserController{
    private userService:UserService;
    constructor(userService: UserService){
        this.userService = userService;
    }
    me = async(req: AuthenticationRequest, res : Response) => {
        const user = await this.userService.getMe(req.userId!);
        if(!user){
            res.status(404).json({message:"user not foud"});
            return;
        }
        res.status(200);
    }
     register = async(req: Request, res: Response) => {
        const data: RegisterInput = req.body;
        const newUser = await this.userService.register(data);
        if(!newUser){
            res.status(409).json({message: "Email invalid"});
            return;
        }
        res.status(201).json({id: newUser.id, name:newUser.name, email: newUser.email});
    }

       login = async(req: Request, res: Response) => {
        const data: LoginInput = req.body;
        const token = await this.userService.login(data);
        if(!token){
            res.status(401).json({message: "invalid credentials"});
            return;
        }
        res.status(200).json({token: token});
       }
}