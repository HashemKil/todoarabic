const Filters = () =>{
    return(
        <>
            <div className="mt-8 flex items-center justify-between flex gap-4"> {/* space from the top, lines up the children in the imddle side by side, and pushes them equally apart */}
                <div className = "flex gap-4">{/* Side by side and apart by 4 */}
                <select className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700"> 
                    <option value = "all">All Statuses</option>
                    <option value = "todo">To Do</option>
                    <option value = "in_progress">In Progress</option>
                    <option value = "completed">Completed</option>
                </select>
                <select className="rounded-xl border  border-slate-200 px-4 py-3 text-slate-700">
                    <option value = "all">All Priorities</option>
                    <option value = "high">High</option>
                    <option value = "medium">Medium</option>
                    <option value = "low">Low</option>
                </select>
                </div>
            <input type="text" placeholder="Search Tasks..." className="w-80 rounded-xl border border-slate-200 px-4 py-3 text-slate-700"/>
            </div>

        </>
    );
}
export default Filters;