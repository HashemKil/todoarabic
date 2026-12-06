import type {Status} from "../types/taskType";

interface Props{
    status : Status;
};

const statusClasses = {
    todo: "bg-red-100 text-red-700",
    in_progress: "bg-indigo-100 text-indigo-700",
    completed: "bg-green-100 text-green-700"
};

const SLabel = ({ status } : Props) => {
    return(
       <>
        <select defaultValue={status} className={`rounded-lg px-3 py-1 text-sm font-medium ${statusClasses[status]}`}>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
        </select>
       </>
    );
};
export default SLabel;