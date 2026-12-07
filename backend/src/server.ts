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

//database class should handle the connection and the instance should be singleton. getinstance and authenticate. 

//the front door

//1. We create the objects and link them
//2. DB > Task Repo > Task Service > Task Controller
//3. The router is built from the controller
//4. The database is connected then server starts listening 
//EXAMPLE TO REMEMBER THE WORKFLOW:
// A request comes in to change a task's status, the server will receive it and the middleware will run in order, cors() will add the header and accept the answer, 
// express.json() will read the body and turn it into an object
// The router will find the matching route (bc its the menu), say /api/task/2, will put 2 in req.params.id and then it will pass it on to the taskcontroller.updateTask
// the controller will read the id from the url and convert it into a number, reads the data from the body, calls the service with the plain values and then waits.
// the service (chef) will ask the repo to find task 2 and then wiats
// repository (storage) calls sequelize, SELECT * FROM tasks WHERE ID =2 , finds it and then send it back and then turns the row into a taks object,
//  then the repo returns it to the service
// service makes sure it exists then asks to update it from the repo, the repo will then go ahead and update, save it, and return the updated task object to the service, then to the controller
// controller will send back a 200 OK 
