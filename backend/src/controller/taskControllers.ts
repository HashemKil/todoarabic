import { NextFunction, request, Request, Response } from "express";
import express from "express";
import { TaskAttribs } from "../types/task";

let tasks: TaskAttribs[] = [
    {id: 1, title: "Finish Project Setup", description: "Create repo and setup the backend", priority: "high", dueDate: new Date('2026-11-24'), status: "in_progress"},
    {id: 2, title: "Build Task APIs", description: "Implement CRUD endpoints", priority: "medium", dueDate: new Date('2026-11-25'), status: "todo"},   
    {id: 3, title: "Create React UI", description: "Build the task list and form", priority: "medium", dueDate: new Date('2026-11-26'), status: "todo"},
    {id: 4, title: "Test and fix issues", description: "Test all features and bugs", priority: "high", dueDate: new Date('2026-11-27'), status: "completed"}

]; 

const checkMiddleWare = (req: Request, res:Response, next:NextFunction) => {
    console.log(`${req.method} - ${req.url}`);
};

export const addTask = (req: Request, res: Response) => {
    const taske: task = {
        id : tasks.length +1,
        title : req.body.title,
        description : req.body.description,
        priority : req.body.priority,
        dueDate : req.body.dueDate,
        status : req.body.status
    };
    tasks.push(taske);
    res.status(201);
};

export const getTasks =  async (req : Request, res : Response) => { //logic is wrong, if both are 1 
    try{
    const priority = req.query.priority;
    const status = req.query.status;
    if(!priority){
        if(!status){
        res.json(tasks);
        return;
     }
    }
    if(priority){
    const filteredTasks = tasks.filter((task) => task.priority === priority);
    console.log( 'Getting the tasks');
    res.status(201).json(filteredTasks);
    }
    if(status){
    const filteredTasks = tasks.filter((task) => task.status === status);
    console.log( 'Getting the tasks');
    res.status(201).json(filteredTasks);
    }
}
catch(err){
    return res.sendStatus(500).json(err);
}
};

export const getTasksByID = (req : Request<{id: string}>, res: Response) => {
    console.log(req.params);
    const parsedID = parseInt(req.params.id);
    if(isNaN(parsedID)){
        res.status(400).send({msg : "Error"});
    }
    const findTask = tasks.find((task) => task.id === parsedID); //returns full object where the id matches
    if(!findTask) return res.sendStatus(404);
    return res.send(findTask);
}

export const patchTasks = (req : Request<{id: string}>, res : Response) => {
    const {body, params : { id }} = req;
    const parsedID = parseInt(req.params.id);
    if(isNaN(parsedID)){
        res.status(400).send({msg : "Error"});
    }
    const findTaskIndex = tasks.findIndex((task) => task.id === parsedID);  //find by ID
    if(!findTaskIndex) return res.sendStatus(404);

    tasks[findTaskIndex] = {...tasks[findTaskIndex], ...body}; 
    return res.status(200);
};

export const deleteTasks = (req: Request<{id: string}>, res: Response) => {
    const {params : {id}} = req;
     const parsedID = parseInt(req.params.id);
    if(isNaN(parsedID)){
        res.status(400).send({msg : "Error"});
    }
    const findTaskIndex = tasks.findIndex((task) => task.id === parsedID);  //find by ID
    if(!findTaskIndex) return res.sendStatus(404);
    tasks.splice(findTaskIndex, 1);
    return res.status(200);

};

//the waiter