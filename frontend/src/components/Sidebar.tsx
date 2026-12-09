import {NavLink} from "react-router-dom";
import { FaList, FaBook} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import * as authenticateActions from "../redux/actionCreators/authenticateActions";


const activeLink = 'rounded-xl px-4 py-3 bg-indigo-500 text-white';
const inactiveLink = 'rounded-xl px-4 py-3 text-indigo-100 hover:bg-white/10';
const Sidebar =()=>{
    const dispatch = useDispatch();
    const user = useSelector((state: any) => state.auth.user);
    return (
        <>
        <aside className="w-64 bg-indigo-800 px-4 py-8 flex flex-col">
            <h1 className="mb-10 px-2 text-2xl font-bold text-white">{user?.name}'s To Do List</h1>
            <nav className = "flex flex-col gap-2"> 
                <NavLink to="/" end  className={({isActive}) => (isActive ? activeLink : inactiveLink)}>
                    <div className="justify flex"><FaList size={20}/> <p className="px-3">Tasks</p></div>
                </NavLink>
                <NavLink to="/summary" className = {({ isActive }) => (isActive ? activeLink : inactiveLink)}>
                <div className="justify flex"><FaBook size={20}/> <p className="px-3">Summary</p></div>
                </NavLink>
            </nav>
            <div className="mt-auto">
                <Link onClick={() => dispatch(authenticateActions.logout())} className="block text-center border py-2 px-4 rounded-md mt-2 text-white" to="/login">Log Out</Link>
            </div>
        </aside>
        
        </>
    );
};
export default Sidebar;