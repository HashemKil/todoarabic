import { Task } from "../models/taskModel";
import { MakeTaskInput, UpdateTask } from "../types/task";

export async function findAll(): Promise<Task[]>{ //return types, this gives back an array of tasks
    return Task.findAll{order : [["id", "DESC"]]});
}

export async function findById(id: number): Promise<Task | null>{ //give a task or a null if none are found, id:number takes one parameter with an id that mus tbe an int
    return Task.findByPk(id);
}

export async function create(data: MakeTaskInput): Promise<Task>{ // only one task
    return Task.Create(data);
}

export async function update(task: Task, data: UpdateTask): Promise<Task>{ // task is the parameters name, takes a task object, same or update task
    return task.update(data);
}

export async function remove(task: Task): Promise<void>{ // return void
    await task.destroy();
}