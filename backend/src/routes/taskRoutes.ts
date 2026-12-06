import { Router } from "express";
import express from "express";
import { TaskController} from "../controller/taskControllers";

export const startRouter = (taskController : TaskController) => {
    const taskrouter = Router();

    taskrouter.post('/', taskController.makeTask);

    taskrouter.get('/', taskController.getTasks);

    taskrouter.get('/:id', taskController.getTaskById);

    taskrouter.patch('/:id', taskController.updateTask);

    taskrouter.delete('/:id', taskController.deleteTasks);

    return taskrouter;

};
//the menu