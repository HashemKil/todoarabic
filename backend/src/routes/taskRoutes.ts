import { task } from "../model/task";
import { Router } from "express";
import express from "express";
import { addTask, deleteTasks, getTasks, getTasksByID, patchTasks } from "../controller/taskControllers";

const taskrouter = Router();

taskrouter.post('/add', addTask);

taskrouter.get('/', getTasks);

taskrouter.get('/:id', getTasksByID);

taskrouter.patch('/:id', patchTasks);

taskrouter.delete('/:id', deleteTasks);

export default taskrouter;