import { UserRepository } from "../repositories/userRepository"; //imports all repo has to offer and put them into an object to be used.
import { User } from "../models/userModel";
import { MakeUserInput, UpdateUser } from "../types/user";
//make it a class instead of function 
//inject repo, not make an object
//controller inject the service inside of it.

export class UserService{
    private userRepository: UserRepository;
    constructor(userRepository: UserRepository){
        this.userRepository = userRepository;
    }
     async  getAllUsers(): Promise<User[]> {
        return this.userRepository.findAll();
    }

     async  getUsersByID(id:number): Promise<User | null>{
        return this.userRepository.findById(id);
    }

     async  createUser(data: MakeUserInput): Promise<User>{
        return this.userRepository.create(data);
    }

     async  updateUser(id:number, data:UpdateUser): Promise<User|null>{
        const user = await this.userRepository.findById(id);
        if(!user) return null;
        return this.userRepository.update(user,data);
    }

     async  deleteUsers(id:number): Promise<boolean>{
        const user = await this.getUsersByID(id);
        if(!user) return false;
        await this.userRepository.remove(user);
        return true;
    }
}
