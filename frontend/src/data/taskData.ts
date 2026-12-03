import type { Task } from "../types/taskType";

{/* we connect the fake tasks with the Task inside the type and then we can access it with Task.status*/}
export const faketasks: Task[] = [
    {id:1, title:"Finish Project Setup", description: "Create repo and setup the backend", priority :"high", dueDate : "2026-11-24", status:"in_progress"},
    {id:2, title:"Build task APIs", description: "Implement CRUD endpoints", priority :"medium", dueDate : "2026-11-25", status:"todo"},
    {id:3, title:"Create React UI", description: "Build the task list and form", priority :"medium", dueDate : "2026-11-26", status:"todo"},
    {id:4, title:"Test and fix issues", description: "Test all features and fix bugs", priority :"high", dueDate : "2026-11-27", status:"completed"},

];