import SummaryCards from "../components/SummaryCards";
import { faketasks } from "../data/taskData";
import Filters from "../components/Filter";
import TaskList from "../components/TaskList";
import { FaPlus } from "react-icons/fa";

const TasksView = () => {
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
        <button className="rounded-xl px-4 py-3 bg-indigo-800 text-white ml-5 w-30 mb-3"> <div className="flex justify-between"> <FaPlus size={20}  className="px-1"/> Add Task </div></button>
        </div>
        <div className="grid grid-cols-3 gap-6">
        <SummaryCards label="Total Tasks" count = {total} color = "blue"/>
        <SummaryCards label="Completed" count = {completed} color = "green"/>
        <SummaryCards label="Pending" count = {pending} color = "yellow"/>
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