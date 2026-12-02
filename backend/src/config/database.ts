import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import {Task} from "../models/taskModel"

dotenv.config(); //puts .env detials into process.env (object)

const dbname = process.env.DB_NAME || "todo_db";
const dbuser = process.env.DB_USER || "postgres";
const dbpw = process.env.DB_PASSWORD || "";
const dbHost = process.env.DB_HOST || "localhost" ;
const dbport = Number(process.env.DB_PORT) || 5432; //convert into number
//putting the values inside with the backupvalues || incase of any error.

export const sequelize = new Sequelize({
    database:dbname,
    username:dbuser,
    password:dbpw,
    host: dbHost,
    port: dbport,
    dialect: "postgres",
    logging: false,
    models: [Task]
});

//create connection using the values