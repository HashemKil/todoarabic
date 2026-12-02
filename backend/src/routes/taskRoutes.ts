import { Router } from "express";
import express from "express";
import { makeTask, deleteTasks, getTasks, getTaskById, updateTask} from "../controller/taskControllers";

const taskrouter = Router();

taskrouter.post('/', makeTask);

taskrouter.get('/', getTasks);

taskrouter.get('/:id', getTaskById);

taskrouter.patch('/:id', updateTask);

taskrouter.delete('/:id', deleteTasks);

export default taskrouter;


//the menu