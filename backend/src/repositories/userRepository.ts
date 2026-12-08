import { User } from "../models/userModel";
import { UserAttribs } from "../types/user";


export class UserRepository{

     async  findAll(): Promise<User[]>{ 
        return User.findAll({order : [["id", "DESC"]]});
    }

     async  findById(id: number): Promise<User | null>{ 
        return User.findByPk(id);
    }

     async  remove(user: User): Promise<void>{ 
        await user.destroy();
    }
}