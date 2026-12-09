import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
export interface AuthenticationRequest extends Request{
    userId? :number;
}

export const authenticationWare = (req: AuthenticationRequest, res: Response, next: NextFunction) => {

    const token = req.cookies.token;

    if(!token){
        res.status(401).json({message: "invalid "})
        return ;
    }
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as {id : number};
        req.userId = payload.id;
        next();
    }
    catch{
        res.status(401).json({message: "invalid token"});
    }
};

//modify to be in the cookie & the hwole flow through the cookie, logins response will be the user object with all his details,, frontend will check all his details
//checks if the user is bearer of a token by slicing up the received header, if it has the jwt then provide , runs at every request