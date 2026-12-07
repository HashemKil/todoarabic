import app from "./app";
import {Database} from "./config/database";



const PORT = 3000;


async function main(){
    try{
        await Database.getInstance().authenticate();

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
