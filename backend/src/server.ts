import "reflect-metadata";
import express from "express";
import cors from "cors";
import taskrouter from "./routes/taskRoutes";
const { sequelize} = require('./config/database')


const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.json({ message: "To do "});
});

app.use(cors());
app.use(express.json());
app.use('/api/tasks', taskrouter)   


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