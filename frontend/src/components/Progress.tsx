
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
                <div className="justify-center items-center flex">
                    <h1 className="text-lg">Current Progress:</h1>
                </div>
                <div className="justify-center items-center flex">
                    <h1 style={{fontSize: '120px', fontWeight: 'bold'}}>{calculatedPercent} %</h1>
                </div>

                <div className="justify-center items-center flex">
                    <h1 className="text-lg">Upcoming Task:</h1>
                </div>

            </>
        
        
        
        );

}
export default Progress;