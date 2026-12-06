export type Priority = "high" | "medium" | "low";
export type Status = "todo" | "in_progress" | "completed";
export interface Task{
    id: number;
    title: string;
    description:string;
    priority : Priority;
    dueDate: string;
    status:Status;
}
export interface TaskInput{
    title:string;
    description:string;
    priority:Priority;
    dueDate:string;
    status:Status;
}

//description of the task and it has to mathc the backend