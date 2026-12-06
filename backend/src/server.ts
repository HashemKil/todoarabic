import "reflect-metadata";
import express from "express";
import cors from "cors";
import { sequelize } from "./config/database";
import { TaskRepository } from "./repositories/taskRepository";
import { TaskService } from "./services/taskService";
import { TaskController } from "./controller/taskControllers";
import { startRouter } from "./routes/taskRoutes";



const app = express();

const PORT = 3000;

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);
app.get("/", (req, res) => {
    res.json({ message: "To do "});
});

app.use(cors());
app.use(express.json());
app.use('/api/tasks', startRouter(taskController));   


async function main(){
    try{
        await sequelize.authenticate();
        console.log("Connected")

        app.listen(PORT, () => {
        console.log('Server running on ${PORT}');
    });
 } catch(error){
        console.error(error);
    }
}

main();

//the front door