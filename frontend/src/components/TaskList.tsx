import type { Task } from "../types/taskType";
import PLabel from "./PLabel";
import SLabel from "./SLabel";

interface Props { 
    tasks: Task[];
}


const TaskList = ({tasks } : Props) => {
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
                            <td className="p-4">{task.dueDate}</td>
                            <td className="p-4"><SLabel status = {task.status}/></td>
                            <td className="p-4">
                                <button className="border border-slate-300 rounded-xl mr-4 hover:bg-indigo-600 hover:text-white px-4 py-4">+</button>
                                <button className="border border-slate-300 rounded-xl mr-4 hover:bg-indigo-600 hover:text-white px-4 py-4">-</button>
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