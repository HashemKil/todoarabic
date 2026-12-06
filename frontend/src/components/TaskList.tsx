import type { Task } from "../types/taskType";
import PLabel from "./PLabel";
import SLabel from "./SLabel";
import { FaTrash, FaPen, FaCalendar} from "react-icons/fa";
import { useState } from "react";
import DeleteModal from "./DeleteModal";

interface Props { 
    tasks: Task[];
}


const TaskList = ({tasks } : Props) => {
    const [open, setOpen] = useState(false);
    return(
        <>  
            <table className ="mt-3 w-full">
                <thead> {/*header*/}
                    <tr className="bg-slate-100 text-left text-sm text-slate-700">
                        <th className="p-4">Select</th>
                        <th className="p-4">Task</th>
                        <th className="p-4">Priority</th>
                        <th className="p-4" >Due Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task)=>(
                        <tr key={task.id} className="border border-slate-100">
                            <td className="p-4"><input type = "checkbox"/></td>
                            <td className="p-4">
                                <p>{task.title}</p>
                                <p className="text-slate:500">{task.description}</p>
                            </td>
                            <td className="p-4"><PLabel priority = {task.priority} /></td>
                            <td className="p-4"> <div className="flex items-center gap-2"><FaCalendar/>{task.dueDate}</div></td>
                            <td className="p-4"><SLabel status = {task.status}/></td>
                            <td className="p-4">
                                <button className="cursor-pointer px-3"><FaPen size={16}color="blue"/></button>
                                <button className="cursor-pointer px-3" onClick={()=> setOpen(true)}><FaTrash size={16}color="red"/></button>

                                <DeleteModal open={open} onClose={() => setOpen(false)}>
                                    <FaTrash size={40}color="red" className="justify-center mx-auto my-auto"/>
                                    <div className="mx-auto my-4 w-48">
                                        <h3 className="text-lg font-black text-gray-800 py-1">Confirm Delete</h3>
                                        <p className="text-sm text-gray-500 py-1">Are you sure you want to delete?</p>
                                        <div className="flex gap-4">
                                            <button className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 bg-white-300 hover:bg-indigo-500 hover:text-gray-100">Delete</button>
                                            <button className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 bg-white-300 hover:bg-indigo-500 hover:text-gray-100" onClick={()=>setOpen(false)}>Cancel</button>
                                        </div>
                                    </div>
                                </DeleteModal>


                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            
        </>
    );
};

export default TaskList;


{/*We have props being sent from the fake data, to the props from the Taskview, then we go through them and make them into rows, rows are made base don how many tasks are in the array  */}
{/*.map will go through each item at a time, basically for every task in tasks, return a <tr> and show all of them here */}