//for sequelizer, sequelizer is the translator between the javascript and the database, its the ORM, maps objects to rows in db
//basically the hibernate in springboot
//describes the table only
import {Table, Column, Model, DataType, AllowNull, PrimaryKey, AutoIncrement} from "sequelize-typescript";
import { sequelize } from "../config/database"; //to know what db
import { Priority, Status, TaskAttribs} from "../types/task"; 
import {Optional} from "sequelize"; 


type TaskAttributesOptional = Optional<TaskAttribs, 'id' |'createdAt' |'updatedAt'>; //this says we dont need to fill them in because the DB will do it by itself.

@Table({
    tableName: "tasks",
    timestamps:true // for createdat and updatedat
})
export class Task extends Model<TaskAttribs, TaskAttributesOptional>{
    @Column({
        type:DataType.INTEGER,
        primaryKey: true,
        autoIncrement: true
    })
    id!:number;
    @Column({
        type: DataType.STRING,
        allowNull : false,
    })
    title!:string;
    @Column({
        type:DataType.STRING,
        primaryKey: true,
        autoIncrement:true,
        allowNull:false
    })
    description!:string;
    @Column({
        type:DataType.ENUM("high", "medium", "low"),
        allowNull:false
    })
    priority!: Priority;
    @Column({
        type:DataType.STRING,
        allowNull:false
    })
    dueDate!: String;
    @Column({
        type:DataType.ENUM("todo", "in_progress", "completed"),
        allowNull:false
    })
    status!: Status;
}