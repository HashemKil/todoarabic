import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
export interface AuthenticationRequest extends Request{
    userId? :number;
}

export const authenticationWare = (req: AuthenticationRequest, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if(!header || !header.startsWith("Bearer ")){
        res.status(401).json({message: "invalid token"})
        return ;
    }
    const token = header.split(" ")[1]; // only the eyJ part 
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as {id : number};
        req.userId = payload.id;
        next();
    }
    catch{
        res.status(401).json({message: "invalid token"});
    }
};

//modify to be in the cookie & the hwole flow through the cookie
//checks if the user is bearer of a token by slicing up the received header, if it has the jwt then provide , runs at every request