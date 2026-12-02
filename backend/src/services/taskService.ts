import * as taskRepository from "../repositories/taskRepository"; //imports all repo has to offer and put them into an object to be used.
import { Task } from "../models/taskModel";
import { MakeTaskInput, UpdateTask } from "../types/task";
//make it a class instead of function 
//inject repo, not make an object
//controller inject the service inside of it.

export async function getAllTasks(): Promise<Task[]> {
    return taskRepository.findAll();
}

export async function getTasksByID(id:number): Promise<Task | null>{
    return taskRepository.findById(id);
}

export async function createTask(data: MakeTaskInput): Promise<Task>{
    return taskRepository.create(data);
}

export async function updateTask(id:number, data:UpdateTask): Promise<Task|null>{
    const task = await taskRepository.findById(id);
    if(!task) return null;
    return taskRepository.update(task,data);
}

export async function deleteTasks(id:number): Promise<boolean>{
    const task = await getTasksByID(id);
    if(!task) return false;
    await taskRepository.remove(task);
    return true;
}