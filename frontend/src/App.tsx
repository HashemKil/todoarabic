import{ Routes, Route, Outlet, Navigate} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TasksView from "./pages/TasksView";
import SummaryView from "./pages/SummaryView";
import Login from "./pages/Login";
import Register from "./pages/Register"

function MainLayout(){
  const token = localStorage.getItem("toke");
  if(!token){
    return <Navigate to="/login" replace />;
  }
  return(
    <div className="bg-indigo-50 flex min-h-screen App">
      <Sidebar/>
      <main className ="flex-1 p-6">  {/*flex-1 means take over all the remaining place */}
        <div className="min-h-full rounded-2xl bg-white p-8 shadow-sm">
          <Outlet/>
    </div>
    </main>
    </div>
  );
}
function App(){
  return (
    <Routes>
      <Route path ="/login" element ={<Login/>} />
      <Route path ="/register" element ={<Register/>} />
      <Route element={<MainLayout/>}>
        <Route path = "/" element={<TasksView/>}/>
        <Route path = "/summary" element={<SummaryView/>}/>
       </Route>
      </Routes>
  );
}
export default App;