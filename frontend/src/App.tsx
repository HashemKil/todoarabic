import{ Routes, Route, Outlet, Navigate} from "react-router-dom";
import { useDispatch, useSelector} from "react-redux";
import Sidebar from "./components/Sidebar";
import TasksView from "./pages/TasksView";
import SummaryView from "./pages/SummaryView";
import Login from "./pages/Login";
import Register from "./pages/Register"
import { useEffect } from "react";
import * as authenticateActions from "./redux/actionCreators/authenticateActions"

function MainLayout(){
  const {user, checked} = useSelector((state: any) => state.auth);
  if(!checked) return <p>Loading</p>
  if(!user){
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
  const dispatch = useDispatch();
  useEffect(()=> {
    dispatch(authenticateActions.getMe());
  }, [dispatch]);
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