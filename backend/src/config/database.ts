import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import {Task} from "../models/taskModel"

dotenv.config(); //puts .env detials into process.env (object)


export class Database{
    private static instance: Database;
    private sequelize: Sequelize;
    private constructor(){
        this.sequelize = new Sequelize({
        database : process.env.DB_NAME || "todo_db",
        username :  process.env.DB_USER || "postgres",
        password :  process.env.DB_PASSWORD || "",
        Host : process.env.DB_HOST || "localhost",
        port : Number(process.env.DB_PORT) || 5432, //convert into number
        //putting the values inside with the backupvalues || incase of any error.
        dialect: "postgres",
        logging: false,
        models: [Task]
    });
}

    public static getInstance(): Database{
        if(!Database.instance){
            Database.instance = new Database();
        }
        return Database.instance;
    }
    public async authenticate(): Promise<void>{
        await this.sequelize.authenticate();
        console.log("Connected");
    }
}

//create connection using the values