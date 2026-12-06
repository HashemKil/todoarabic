import Progress from "../components/Progress";
import UpComingCard from "../components/UpComingCard";
import { faketasks } from "../data/taskData";
const SummaryView = () => {
    return( 
    <>
        <h1 className="text-3xl font-bold">Summary</h1> 
         <Progress/>
         <UpComingCard tasks={faketasks} />
    </>
    );
};
export default SummaryView;