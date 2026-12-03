const Filters = () =>{
    return(
        <>
            <div>
                <select >
                    <option value = "all">All</option>
                    <option value = "todo">To Do</option>
                    <option value = "in_progress">In Progress</option>
                    <option value = "completed">Completed</option>
                </select>
            </div>
            <div>
                <select>
                    <option value = "all">All</option>
                    <option value = "high">High</option>
                    <option value = "medium">Medium</option>
                    <option value = "low">Low</option>
                </select>
            </div>
            <input type="text" placeholder="Search Tasks..."/>

        </>
    );
}
export default Filters;