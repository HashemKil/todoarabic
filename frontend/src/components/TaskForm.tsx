import { useState } from "react";
import type { Priority, Status, Task} from "../types/taskType";
import { connect } from "react-redux";
import { bindActionCreators, type Dispatch } from "redux";
import * as taskActionCreators from "../redux/actionCreators/taskActions";




interface Props{
    task: Task | null;
    onCancel: () => void;
    taskActions: typeof taskActionCreators;
}

const TaskForm=({task, onCancel, taskActions}:Props) => {
    const [title, setTitle] = useState(task? task.title : "");
    const [description, setDescription] = useState(task? task.description : "");
    const [priority, setpriority] = useState<Priority>(task? task.priority : "low");
    const [dueDate, setDueDate] = useState(task? task.dueDate : "");
    const [status, setStatus] = useState<Status>(task? task.status : "todo");

    const handleSubmit = (event : React.FormEvent) => {
        event.preventDefault();
        const data = {title, description, priority, dueDate, status};
        
        if(task){taskActions.updateTasks(task.id, data));}
        else{taskActions.addTasks(data));}
        onCancel();
    };
    return(
        <>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h2 className="text-lg font-black text-gray-800">{task ? "Edit Task" : "Add Task"}</h2>

            <label htmlFor="title">Title:</label>
            <input id="title" type="text" placeholder="Title" required value = {title} onChange={(e) => setTitle(e.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"/>

            <label htmlFor="description">Description:</label>
            <input id="description" type="text" placeholder="Description" required value = {description}  onChange={(e) => setDescription(e.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"/>

            <div className="grid grid-cols-3 gap-4">

                <label htmlFor="priority">Priority:</label>
                <select id="priority"  value = {priority}  onChange={(e) => setpriority(e.target.value as Priority)} className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"> 
                        <option value = "high">High</option>
                        <option value = "medium">Medium</option>
                        <option value = "low">Low</option>
                    </select>

                
                <label htmlFor="date">Due Date:</label>
                <input id="date" type="date" required value = {dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 mt-2"/>
            

                <label htmlFor="status">Status:</label>
                <select id="status" value = {status} onChange={(e)=>setStatus(e.target.value as Status)} className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"> 
                        <option value = "todo">To Do</option>
                        <option value = "in_progress">In Progress</option>
                        <option value = "completed">Completed</option>
                    </select>
                </div>
            <div className="flex gap-2 justify-center mt-10">
                 <button type="submit" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 bg-white hover:bg-indigo-500 hover:text-gray-100">{task ? "Save" : "Add"}</button>
                 <button type="button" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 bg-white hover:bg-indigo-500 hover:text-gray-100" onClick={onCancel}>Cancel</button>
            </div>
            </form>
        </>
    );
};
function mapDispatchToProps(dispatch: Dispatch){
    return {
        taskActions: bindActionCreators(taskActionCreators, dispatch),
    };
}
export default connect(null, mapDispatchToProps)(TaskForm);