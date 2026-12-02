import {NavLink} from "react-router-dom";
const Sidebar =()=>{
    return (
        <aside className="w-64 bg-indigo px-4 py-8">
            <h1 className="mb-10 px-2 text-2xl font-bold text-white">To-Do List</h1>
            <nav className = "flex flex-col gap-2">
                <NavLink to="/" end >
                    Tasks
                </NavLink>
                <NavLink to="/summary" >
                Summary
                </NavLink>
            </nav>
        </aside>
    );
};
export default Sidebar;