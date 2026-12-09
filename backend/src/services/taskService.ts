import { TaskRepository } from "../repositories/taskRepository"; //imports all repo has to offer and put them into an object to be used.
import { Task } from "../models/taskModel";
import { MakeTaskInput, UpdateTask } from "../types/task";
//make it a class instead of function 
//inject repo, not make an object
//controller inject the service inside of it.

export class TaskService{
    private taskRepository: TaskRepository;
    constructor(taskRepository: TaskRepository){
        this.taskRepository = taskRepository;
    }
     async  getAllTasks(userId: number): Promise<Task[]> {
        return this.taskRepository.findAll(userId);
    }

     async  getTasksByID(id:number, userId:number): Promise<Task | null>{
        return this.taskRepository.findById(id, userId);
    }

     async  createTask(data: MakeTaskInput, userId:number): Promise<Task>{
        return this.taskRepository.create(data, userId);
    }

     async  updateTask(id:number, data:UpdateTask, userId:number): Promise<Task|null>{
        const task = await this.taskRepository.findById(id, userId);
        if(!task) return null;
        return this.taskRepository.update(task,data);
    }

     async  deleteTasks(id:number, userId:number): Promise<boolean>{
        const task = await this.taskRepository.findById(id, userId);
        if(!task) return false;
        await this.taskRepository.remove(task);
        return true;
    }
}
