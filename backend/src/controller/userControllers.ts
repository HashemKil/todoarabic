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
        res.status(200).json({id : user.id, name: user.name, email: user.email});
    }
     register = async(req: Request, res: Response) => { //if good data -> 201, else 409
        const data: RegisterInput = req.body;
        const newUser = await this.userService.register(data);
        if(!newUser){
            res.status(409).json({message: "Email invalid"});
            return;
        }
        res.status(201).json({id: newUser.id, name:newUser.name, email: newUser.email});
    }

       login = async(req: Request, res: Response) => { //if good data -> 200, 401
        const data: LoginInput = req.body;
        const attempt = await this.userService.login(data);
        if(!attempt){
            res.status(401).json({message: "invalid credentials"});
            return;
        }
        res.cookie("token", attempt.token,{
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge : 24*60*60*1000
        });
        res.status(200).json({id: attempt.user.id, name: attempt.user.name, email: attempt.user.email});
    }
        logout = async(req: Request, res: Response) => {
            res.clearCookie("token", {httpOnly : true, sameSite: "lax", secure:false});
            res.status(200).json({message: "logged out"});
        }
}
