import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserRepository } from "../repositories/userRepository"; //imports all repo has to offer and put them into an object to be used.
import { User } from "../models/userModel";
import { RegisterInput, LoginInput } from "../types/user";
//make it a class instead of function 
//inject repo, not make an object
//controller inject the service inside of it.

export class UserService{
    private userRepository: UserRepository;
    constructor(userRepository: UserRepository){
        this.userRepository = userRepository;
    }
    async getMe(id:number): Promise<User | null>{ //finds the user
        return this.userRepository.findById(id);
    }
     
     async  register(data: RegisterInput): Promise<User | null>{ //check if email taken, if not encrypt password and and store it as the value.
        const existing = await this.userRepository.findByEmail(data.email);
        if(existing) return null;
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return this.userRepository.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
        });
    }


    async login(data: LoginInput):Promise<{user: User ; token: string} | null>{ //check if email exists, then check the password with the hashed, if correct then give token, if not then give nothing back.
        const user = await this.userRepository.findByEmail(data.email);
        if(!user) return null;
        const correct = await bcrypt.compare(data.password, user.password);
        if(!correct) return null;
        const token = jwt.sign(
          {id:user.id},
          process.env.JWT_SECRET as string,
          { expiresIn: "1d"}  
        );
        return {user: user, token : token};
    }
    
}
