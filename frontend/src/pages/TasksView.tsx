import SummaryCards from "../components/SummaryCards";
import { faketasks } from "../data/taskData";

const TasksView = () => {
    const total = faketasks.length;
    const completed = faketasks.filter((task => task.status === "completed")).length;
    const pending = total-completed;
    return(
    <div className="grid grid-cols-3 gap-6">
    <SummaryCards label="Total Tasks" count = {total} color = "blue"/>
    <SummaryCards label="Completed" count = {completed} color = "green"/>
    <SummaryCards label="Pending" count = {pending} color = "yellow"/>
    {/*a card with props which are like parameters, each one looks different depending on the input that we put */}
    </div>
    );
};
export default TasksView;