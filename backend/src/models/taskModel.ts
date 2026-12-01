//for sequelizer, sequelizer is the translator between the javascript and the database, its the ORM, maps objects to rows in db
//basically the hibernate in springboot
//describes the table only
import { sequelize } from "../config/database"; //to know what db
import { Priority, Status, TaskAttribs} from "../types/task"; 
import { DataTypes, Model, Optional} from "sequelize"; 


type TaskAttributesOptional = Optional<TaskAttribs, 'id' |'createdAt' |'updatedAt'>; //this says we dont need to fill them in because the DB will do it by itself.

export class Task extends Model<TaskAttribs, TaskAttributesOptional>{ //each one takes its own row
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
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    },
    {
        sequelize,
        tableName:"tasks",
        timestamps:true,
    }
)