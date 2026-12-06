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
     async  getAllTasks(): Promise<Task[]> {
        return this.taskRepository.findAll();
    }

     async  getTasksByID(id:number): Promise<Task | null>{
        return this.taskRepository.findById(id);
    }

     async  createTask(data: MakeTaskInput): Promise<Task>{
        return this.taskRepository.create(data);
    }

     async  updateTask(id:number, data:UpdateTask): Promise<Task|null>{
        const task = await this.taskRepository.findById(id);
        if(!task) return null;
        return this.taskRepository.update(task,data);
    }

     async  deleteTasks(id:number): Promise<boolean>{
        const task = await this.getTasksByID(id);
        if(!task) return false;
        await this.taskRepository.remove(task);
        return true;
    }
}
