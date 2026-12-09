import { Request, Response } from "express";
import * as taskService from "../services/taskService"
import express from "express";
import { MakeTaskInput, UpdateTask } from "../types/task";
import { TaskService } from "../services/taskService";
import { AuthenticationRequest } from "../middleware/authenticationWare";
//make class and inject inside it the service


export class TaskController{
    private taskService:TaskService;
    constructor(taskService: TaskService){
        this.taskService = taskService;
    }
     makeTask = async(req: AuthenticationRequest, res: Response) => {
        const data: MakeTaskInput = req.body;
        const newTask = await this.taskService.createTask(data, req.userId!);
        res.status(201).json(newTask);
    }

       getTasks = async(req: AuthenticationRequest, res: Response) => {
        const tasks = await this.taskService.getAllTasks(req.userId!);
        res.status(200).json(tasks);
    }

       getTaskById = async(req:AuthenticationRequest, res:Response) =>{
        const id = Number(req.params.id);
        const task = await this.taskService.getTasksByID(id, req.userId!);
        if(!task){
            res.status(404).json({message:"invalid"});
            return;
        }
        res.status(200).json(task);
    }

       updateTask = async(req:AuthenticationRequest, res: Response)=>{
        const id = Number(req.params.id);
        const data: UpdateTask = req.body;
        const updatedTask = await this.taskService.updateTask(id, data, req.userId!);
        if(!updatedTask){
            res.status(404).json({message:"invalid"});
            return;
        }
        res.status(200).json(updatedTask);
    }

       deleteTasks = async(req:AuthenticationRequest, res: Response)=>{
        const id = Number(req.params.id);
        const deleted = await this.taskService.deleteTasks(id, req.userId!);
        if(!deleted){
            res.status(404).json({message:"invalid"});
            return;
        }
        res.sendStatus(204);
    }
}
//the waiter
//no need for any try and catch because apparently async has it built in