import { FaList, FaCheck, FaClock } from "react-icons/fa";
interface Props {
    label: string;
    count: number;
    color: "blue" | "green" | "yellow";
    icon: "list" | "checkmark" | "clock";
}

const colorClasses = {
    blue: "bg-blue-50",
    green: "bg-green-50",
    yellow: "bg-yellow-50",
};

const iconClasses = {
    list : <FaList size = {20}/>,
    checkmark : <FaCheck size = {20}/>,
    clock : <FaClock size = {20}/>
}

const SummaryCards = ({label, count, color, icon} : Props) => {
    return(
        <div className={`inline-flex gap-6 items-center rounded-xl p-6 ${colorClasses[color]}`}>
            <div className="mb-2 text-slate-700">{iconClasses[icon]}</div>
            <p className="text-3xl font-bold text-slate-900">{count}</p>
            <p className="mt-1 text-slate-700">{label}</p>
        </div>
    );
};
export default SummaryCards;