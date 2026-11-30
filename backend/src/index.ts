import express from "express";
import taskrouter from "./routes/taskRoutes";
const mysql = require("mysql");
const app = express();
const db = mysql.createConnection({
    user:"root",
    host:"localhost",
    password:"1234",
    database:"ToDoDB"
})
const PORT = 3000;

app.get("/", (req, res) => {
    res.json({ message: "To do "});
});
app.use(express.json());
app.use('/api/tasks', taskrouter)   

app.listen(PORT, () => {
    console.log('Server running on ${PORT}');
});
