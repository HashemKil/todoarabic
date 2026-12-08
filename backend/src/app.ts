import "reflect-metadata";
import express from "express";
import cors from "cors";
import { TaskRepository } from "./repositories/taskRepository";
import { TaskService } from "./services/taskService";
import { TaskController } from "./controller/taskControllers";
import { startRouter } from "./routes/taskRoutes";

require('dotenv').config()
const jwt = require('jsonwebtoken');
const app = express();

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);
app.use(cors());
app.use(express.json());

app.get("/login", (req, res) => {
    const name = req.body.name;
    const user = {name : name};
    const accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET);
    res.json({accessToken : accessToken})
});

app.use('/api/tasks', startRouter(taskController));   

export default app;
// one to many relationship with the users and the tasks