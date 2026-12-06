
import { faketasks } from "../data/taskData";
const ProgressBar =()=>{
        const total = faketasks.length;
        let completed = 0;
        for(const task of faketasks){
            if(task.status === "completed")
                completed = completed+1;
        }
        const calculatedPercent = (completed/total) * 100;

        return(
            <>
                <div className="bg-white border mx-auto">
                    <div className=""></div>
                </div>

            </>
        
        
        
        );

}
export default ProgressBar;