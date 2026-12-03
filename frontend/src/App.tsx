import{ Routes, Route} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TasksView from "./pages/TasksView";
import SummaryView from "./pages/SummaryView";
import summaryCards from "./components/SummaryCards";
function App(){
  return (
    <div className="bg-indigo-50 flex min-h-screen">
    <Sidebar />
    <main>
    <div className="min-h-screen rounded-2xl bg-slate 100 flex items-center justify-center">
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