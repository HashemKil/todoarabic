import { Request, Response } from "express";
import * as taskService from "../services/taskService"
import express from "express";
import { MakeTaskInput, UpdateTask } from "../types/task";
import { update } from "../repositories/taskRepository";
//make class and inject inside it the service

export async function makeTask(req: Request, res: Response){
    const data: MakeTaskInput = req.body;
    const newTask = await taskService.createTask(data);
    res.status(201).json(newTask);
}

export async function getTasks(req: Request, res: Response){
    const tasks = await taskService.getAllTasks();
    res.status(200).json(tasks);
}

export async function getTaskById(req:Request, res:Response){
    const id = Number(req.params.id);
    const task = await taskService.getTasksByID(id);
    if(!task){
        res.status(404).json({message:"invalid"});
        return;
    }
    res.status(200).json(task);
}

export async function updateTask(req:Request, res: Response){
    const id = Number(req.params.id);
    const data: UpdateTask = req.body;
    const updatedTask = await taskService.updateTask(id,data);
    if(!updatedTask){
        res.status(404).json({message:"invalid"});
        return;
    }
    res.status(200).json(updatedTask);
}

export async function deleteTasks(req:Request, res: Response){
    const id = Number(req.params.id);
    const deleted = await taskService.deleteTasks(id);
    if(!deleted){
        res.status(404).json({message:"invalid"});
        return;
    }
    res.sendStatus(204);
}

//the waiter
//no need for any try and catch because apparently async has it built in