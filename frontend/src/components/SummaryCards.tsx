
interface Props {
    label: string;
    count: number;
    color: "blue" | "green" | "yellow";
}

const colorClasses = {
    blue: "bg-blue-50",
    green: "bg-green-50",
    yellow: "bg-yellow-50",
};

const SummaryCards = ({label, count, color} : Props) => {
    return(
        <div className={`rounded-xl p-6 ${colorClasses[color]}`}>
            <p className="text-3xl font-bold text-slate-900">{count}</p>
            <p className="mt-1 text-slate-700">{label}</p>
        </div>
    );
};
export default SummaryCards;