import SummaryCards from "../components/SummaryCards";
import { faketasks } from "../data/taskData";
import Filters from "../components/Filter";
import TaskList from "../components/TaskList";
import { FaPlus, FaList, FaCheck, FaClock} from "react-icons/fa";
import { useState } from "react";
import AddTask from "../components/AddTask";

const TasksView = () => {
    const [open, setOpen] = useState(false);
    const total = faketasks.length;
    let completed = 0;
    for(const task of faketasks){
        if(task.status === "completed")
            completed = completed+1;
    }
    const pending = total-completed;
    return(
    <>

        <div className="justify-between flex">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <button onClick={()=> setOpen(true)} className="rounded-xl px-4 py-3 bg-indigo-800 text-white ml-5 w-30 mb-3"> <div className="flex justify"> <FaPlus size={20}  className="px-1"/> <p className="justify flex">Add Task </p></div></button>
        <AddTask open={open} onClose={()=> setOpen(false)}>
            <h1 className="text-lg font-black text-gray-800 py-1">Add Task</h1>
            <form>
            <div className="mt-8 flex items-center justify-between flex grid grid-cols-2">
            <label htmlFor="title">Title:</label>
            <input id="title" type="text" placeholder="Title" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"/>
            <label htmlFor="description">Description:</label>
            <input id="description"type="text" placeholder="Description" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"/>
            </div>
            <div className="mt-8 flex items-center justify-between flex gap-4 grid grid-cols-2">
            <label htmlFor="priority">Priority:</label>
            <select id="priority" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"> 
                    <option value = "all">All Priorities</option>
                    <option value = "todo">High</option>
                    <option value = "in_progress">Medium</option>
                    <option value = "completed">Low</option>
                </select>
                <label htmlFor="date">Due Date:</label>
            </div>
            <div className="justify-between flex grid grid-cols-2">
            <input id="date" type="date" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"/>
            </div>
            <div className="justify-between flex grid grid-cols-2">
            <label htmlFor="status">Status:</label>
            <select id="status" className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"> 
                    <option value = "all">All Statuses</option>
                    <option value = "todo">To Do</option>
                    <option value = "in_progress">In Progress</option>
                    <option value = "completed">Completed</option>
                </select>
            </div>
            <div className="flex gap-2 justify-center mt-10">
                 <button className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 bg-white-300 hover:bg-indigo-500 hover:text-gray-100">Add</button>
                 <button className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 bg-white-300 hover:bg-indigo-500 hover:text-gray-100" onClick={()=>setOpen(false)}>Cancel</button>
            </div>
            </form>
        </AddTask>
        </div>
        <div className="grid grid-cols-3 gap-6">
            <div>
            <FaList size={20}/>
            <SummaryCards label="Total Tasks" count = {total} color = "blue"/>
            </div>
            <div>
            <FaCheck size={20}/>
            <SummaryCards label="Completed" count = {completed} color = "green"/>
            </div>
            <div>
                <FaClock size={20}/>
            <SummaryCards label="Pending" count = {pending} color = "yellow"/>
            </div>
            {/*a card with props which are like parameters, each one looks different depending on the input that we put */}
        </div>
        <div>
            <Filters/>
            <TaskList tasks={faketasks}/>
        </div>
    </>
    );
};
export default TasksView;