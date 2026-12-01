//for sequelizer, sequelizer is the translator between the javascript and the database, its the ORM, maps objects to rows in db
//basically the hibernate in springboot
import { sequelize } from "../config/database"; //to know what db
import { Priority, Status, task } from "../types/task"; 
import { DataTypes, Model } from "sequelize"; 

export class Task extends Model<task>{ //each one takes its own row
    declare id: number;
    declare title: string;
    declare description: string;
    declare priority : Priority;
    declare dueDate: string;
    declare status: Status;
    declare createdAt: Date;
    declare updatedAt: Date;
}
Task.init( //learning the table structure
    {
        id:{
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey : true
        },
        title:{
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull:false
        },
        priority: {
            type: DataTypes.ENUM("high", "medium", "low"), //can only hold these values
            allowNull: false
        },
        dueDate: {
            type: DataTypes.DATEONLY, //notime
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM("todo", "in_progress", "completed"),
            allowNull:false
        }
    },
    {
        sequelize,
        tableName:"tasks",
        timestamps:true,
    }
)