import type {Priority} from "../types/taskType";

interface Props{
    priority : Priority;
};

const priorityClasses = {
    high: "bg-red-100 text-red-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-green-100 text-green-700"
};

const priorityLabels = {
    high : "High",
    medium : "Medium",
    low : "Low"
};

const PLabel = ({ priority } : Props) => {
    return(
       <span className={`rounded-lg px-3 py-1 text-sm font-medium ${priorityClasses[priority]}`}>{priorityLabels[priority]}</span>
    );
};
export default PLabel