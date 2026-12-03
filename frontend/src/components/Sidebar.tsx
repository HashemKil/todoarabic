import {NavLink} from "react-router-dom";

const activeLink = 'rounded-xl px-4 py-3 bg-indigo-500 text-white';
const inactiveLink = 'rounded-xl px-4 py-3 text-indigo-100 hover:bg-white/10';
const Sidebar =()=>{
    return (
        <aside className="w-64 bg-indigo-800 px-4 py-8">
            <h1 className="mb-10 px-2 text-2xl font-bold text-white">To Do List</h1>
            <nav className = "flex flex-col gap-2">
                <NavLink to="/" end  className={({isActive}) => (isActive ? activeLink : inactiveLink)}>
                    Tasks
                </NavLink>
                <NavLink to="/summary" className = {({ isActive }) => (isActive ? activeLink : inactiveLink)}>
                Summary
                </NavLink>
            </nav>
        </aside>
    );
};
export default Sidebar;