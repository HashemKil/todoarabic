import express from "express";
import taskrouter from "./routes/taskRoutes";

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.json({ message: "To do "});
});

const { sequelize} = require('./src/models/taskModel.ts')

async function main(){
    await sequelize.sync()
}


app.use(express.json());
app.use('/api/tasks', taskrouter)   

app.listen(PORT, () => {
    console.log('Server running on ${PORT}');
});


//the front door