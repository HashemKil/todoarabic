import { FaCalendar } from "react-icons/fa";
import type { Task } from "../types/taskType"
import PLabel from "./PLabel";
interface Props {
    tasks: Task[];
}

const priorityRank = {high : 3, medium : 2, low : 1};
const statusLabels = {todo: "To Do", in_progress:"In Progress", completed:"Completed"}

const UpComingCard = ({tasks}:Props) => {
    let upcoming: Task | null = null;
    for(const task of tasks){
        if(task.status !== "completed"){
            if(upcoming === null){
                upcoming = task;
            }
            else if(priorityRank[task.priority] > priorityRank[upcoming.priority]){
                upcoming = task;
            }
        }
    }
    if(upcoming === null){
        return(
            <>
                <div className="mt-8 rounded-2xl border border-slate-200 p-6 text-center text-slate-500">
                    Nothing to do
                </div>
            </>
        );
    }
    return(
        <>
            <div className="mt-8 rounded-2xl border border-slate-200 p-6">
                <p className="text-xs font-bold uppercase text-indigo-600">Next thing to do</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">{upcoming.title}</h2>
                <p className="mt-1 text-slate-500">{upcoming.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                    <PLabel priority={upcoming.priority} />
                    <span className="rounded-lg bg-slate-100 px-3 py-1 font-medium text-slate-700">{statusLabels[upcoming.status]}</span>
                    <span className="flex items-center gap-2 text-slate-600">
                        <FaCalendar />
                        {upcoming.dueDate}
                    </span>
                </div>
            </div>
        </>
    );
{/* Goes through the list, the task with the highest priority and the closest date gets picked to be shown in the summary view */}

}
export default UpComingCard;