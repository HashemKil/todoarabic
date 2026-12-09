import "reflect-metadata";
import express from "express";
import cors from "cors";
import { TaskRepository } from "./repositories/taskRepository";
import { TaskService } from "./services/taskService";
import { TaskController } from "./controller/taskControllers";
import { startRouter } from "./routes/taskRoutes";
import { UserRepository } from "./repositories/userRepository";
import { UserService } from "./services/userService";
import { UserController } from "./controller/userControllers";
import { startUserRouter } from "./routes/userRoutes";
import { authenticationWare } from "./middleware/authenticationWare";
import cookieParser from "cookie-parser";

const app = express();

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true //cookies will now be sent and received
}));
app.use(express.json());
app.use(cookieParser()); //will fill the req.cookies
app.use('/api/tasks', authenticationWare, startRouter(taskController));
app.use('/api/auth', startUserRouter(userController));

export default app;
// one to many relationship with the users and the tasks