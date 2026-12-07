import{ Routes, Route} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TasksView from "./pages/TasksView";
import SummaryView from "./pages/SummaryView";
import { useDispatch, useSelector } from "react-redux";
import { getTasks } from "./redux/actionCreators/taskActions";

function App(){
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.taskReducer.users);
   
  return (
    <div className="bg-indigo-50 flex min-h-screen App">
      <button onClick={()=> dispatch(getTasks)}>Get Tasks</button>
      <div>Tasks: {tasks.map((task=>(<div>{user.name}</div>)))}</div>
    <Sidebar />
    <main className ="flex-1 p-6">  {/*flex-1 means take over all the remaining place */}
    <div className="min-h-full rounded-2xl bg-white p-8 shadow-sm">
      <Routes>
        <Route path = "/" element={<TasksView/>}/>
        <Route path = "/summary" element={<SummaryView/>}/>
      </Routes>
    </div>
    </main>
    </div>
  )
}
export default App;