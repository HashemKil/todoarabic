import SummaryCards from "../components/SummaryCards";
import Filters from "../components/Filter";
import TaskList from "../components/TaskList";
import { FaPlus, FaTrash} from "react-icons/fa";
import TaskModals from "../components/TaskModals";
import TaskForm from "../components/TaskForm";
import type { Task } from "../types/taskType";
import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators, type Dispatch } from "redux";
import * as taskActionCreators from "../redux/actionCreators/taskActions";

interface Props{
    tasks: Task[];
    isFetching: boolean;
    error: string | null;
    taskActions: typeof taskActionCreators;
}


const TasksView = ({tasks, isFetching, error, taskActions}:Props) => {
    const [open, setOpen] = useState(false);
    const [editTask, setEditTask]=useState<Task | null>(null);
    const [deleteTask, setDeleteTask] = useState<Task | null>(null);
    useEffect(() => { // fetches the tasks at the start of the page
        taskActions.getTasks();
    }, [taskActions]);


    const total = tasks.length;
    let completed = 0;
    for(const task of tasks){
        if(task.status === "completed")
            completed = completed+1;
    }
    const pending = total-completed;


    const openAdd = () => {
        setEditTask(null);
        setOpen(true);
    };

    const openEdit = (task :Task) => {
        setEditTask(task);
        setOpen(true);
    };

    const handlingConfirmDelete = () => {
        if(deleteTask){
            taskActions.deleteTasks(deleteTask.id);
        }
        setDeleteTask(null);
    };
    return(
    <>

        <div className="justify-between flex">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <button onClick={openAdd} className="rounded-xl px-4 py-3 bg-indigo-800 text-white ml-5 w-30 mb-3"> <div className="flex items-center gap-2"> <FaPlus size={20}  className="px-1"/> <p>Add Task </p></div></button>
        </div>
        
        
        <div className="grid grid-cols-3 gap-1">
            <div>
            <SummaryCards label="Total Tasks" count = {total} color = "blue" icon="list"/>
            </div>
            <div>
            <SummaryCards label="Completed" count = {completed} color = "green" icon="checkmark"/>
            </div>
            <div>
            <SummaryCards label="Pending" count = {pending} color = "yellow" icon="clock"/>
            </div>
            {/*a card with props which are like parameters, each one looks different depending on the input that we put */}
        </div>
        
            <Filters/>
            <TaskList tasks={tasks} onEdit={openEdit} onDelete={setDeleteTask}/>
        
        <TaskModals open={open} onClose={() => setOpen(false)}> {open && (<TaskForm task={editTask} onCancel={()=>setOpen(false)} />)}</TaskModals>
        <TaskModals open={deleteTask !== null} onClose={() => setDeleteTask(null)}>
            <FaTrash size={40} color="red" className="mx-auto"/>
            <div className="mx-auto my-4 w-56 text-center">
                <h3 className="py-1 text-lg font-black text-gray-800">Confirm Delete</h3>
                <p className="py-1 text-sm text-gray-500">Are you sure you want to delete?</p>
                <div className="mt-4 flex gap-4">
                    <button onClick={handlingConfirmDelete} className="w-full rounded-xl bg-red-600 py-2 text-white hover:bg-red-700">Delete</button>
                    <button onClick={()=> setDeleteTask(null)} className="w-full rounded-xl border border-slate-200 py-2 text-slate-700">Cancel</button>
                </div>
            </div>
        </TaskModals>


    </>
    );
};

function mapStateToProps(state:any){
    return{
        tasks: state.tasks.tasks,
        isFetching: state.tasks.isFetching,
        error: state.tasks.error
    };
}

function mapDispatchtoProps(dispatch: Dispatch){
    return{
        taskActions: bindActionCreators(taskActionCreators, dispatch),
    };
}
export default connect(mapStateToProps, mapDispatchtoProps)(TasksView);