import { Task } from "../models/taskModel";
import { MakeTaskInput, UpdateTask } from "../types/task";


export class TaskRepository{

     async  findAll(): Promise<Task[]>{ 
        return Task.findAll({order : [["id", "DESC"]]});
    }

     async  findById(id: number): Promise<Task | null>{ 
        return Task.findByPk(id);
    }

     async  create(data: MakeTaskInput): Promise<Task>{ 
        return Task.create(data);
    }

     async  update(task: Task, data: UpdateTask): Promise<Task>{ 
        return task.update(data);
    }

     async  remove(task: Task): Promise<void>{ 
        await task.destroy();
    }
}
//notes for self : Promise is the return type, Promise<Task[]> means it will return an array of tasks, <Promise<Task | null> means it will return task if av, if not null.
//id : number and those are basically parameters, we can use id which is of type number. 