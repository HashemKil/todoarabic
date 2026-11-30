import { Priority, Status } from "../types/task";
export interface task{
        id: number;
        title: string;
        description: string;
        priority : Priority;
        dueDate: Date;
        status: Status;
}