import {Table, Column, Model, DataType, AllowNull, PrimaryKey, AutoIncrement, HasMany, ForeignKey} from "sequelize-typescript";
import { UserAttribs} from "../types/user"; 
import {Optional} from "sequelize"; 
import { Task } from "./taskModel";


type UserAttributesOptional = Optional<UserAttribs, 'id' |'createdAt' |'updatedAt'>; //this says we dont need to fill them in because the DB will do it by itself.

@Table({
    tableName: "users",
    timestamps:true // for createdat and updatedat
})
export class User extends Model<UserAttribs, UserAttributesOptional>{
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
    name!:string;
    @Column({
        type:DataType.STRING,
        allowNull:false,
        unique:true
    })
    email!:string;
    @Column({
        type:DataType.STRING,
        allowNull: false
    })
    password!:string;

    @HasMany(()=> Task)
    tasks!: Task[];
}

