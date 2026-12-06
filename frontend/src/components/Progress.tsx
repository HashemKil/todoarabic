
import { faketasks } from "../data/taskData";
const Progress =()=>{
        const total = faketasks.length;
        let completed = 0;
        for(const task of faketasks){
            if(task.status === "completed")
                completed = completed+1;
        }
        const calculatedPercent = (completed/total) * 100;

        return(
            <>
                <div>
                    <h1 className="text-lg">You are {calculatedPercent} % done with all tasks!</h1>
                </div>

                <div>
                    <h1 className="text-lg">Upcoming Task:</h1>
                </div>

            </>
        
        
        
        );

}
export default Progress;