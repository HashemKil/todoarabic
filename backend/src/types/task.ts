export type Priority = "high" | "medium" | "low";
export type Status = "todo" | "in_progress" | "completed";

export const priorities: Priority[] = ["high", "medium", "low"];
export const statuses: Status[] = ["todo", "in_progress", "completed"]; //for validation

export interface TaskAttribs{ //what it will be like when it comes out of db
        id: number;
        title: string;
        description: string;
        priority : Priority;
        dueDate: string;
        status: Status;
        userId : number;
        createdAt? : Date;
        updatedAt? : Date;
}

export interface MakeTaskInput{
    title: string;
    description: string;
    priority: Priority;
    dueDate: string;
    status: Status;
    userId: number;
}

export interface UpdateTask{
    title?:string;
    description?:string;
    priority?: Priority;
    dueDate? :string;
    status?:Status;
    userid:number;
}
//mental notes for self : export makes it usable from other files like react, priority and status means they are of type priority or status and could be either of these things
//type for improvement type
//MakeTaskInput and UpdateTask are like DTOs, they describe whta the client might send. 
//? means optional
//update task is for patch