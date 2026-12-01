import express from "express";
import taskrouter from "./routes/taskRoutes";
const { sequelize} = require('./models/taskModel.ts')


const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.json({ message: "To do "});
});

async function main(){
    await sequelize.sync()
}


app.use(express.json());
app.use('/api/tasks', taskrouter)   

app.listen(PORT, () => {
    console.log('Server running on ${PORT}');
});

main()

//the front door