import { User } from "../models/userModel";
import { RegisterInput } from "../types/user";


export class UserRepository{

     async  findById(id: number): Promise<User | null>{ 
        return User.findByPk(id);
    }

    async  findByEmail(email: string): Promise<User | null>{ 
        return User.findOne({ where: {email:email}});
    }

     async  create(data: RegisterInput): Promise<User>{ 
        return User.create(data);
    }
}