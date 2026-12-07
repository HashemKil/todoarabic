import type {Task} from "../types/taskType";
import { createSlice, type PayloadAction} from "@reduxjs/toolkit";


interface TaskState{
    tasks: Task[];
    loading: boolean;
    error: string | null;
}

const initialState : TaskState = {
    tasks: [],
    loading: false,
    error: null,
};


export const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers:{


        addTask(state){
            state.loading = true;
            state.error = null;
        },
        addTaskSuccess(state, action: PayloadAction<Task>){
            state.loading = false;
            state.tasks.push(action.payload);
        },
        addTaskError(state, action: PayloadAction<string>){
            state.loading = false;
            state.error = action.payload;
        },


        getTask(state){
            state.loading=true;
            state.error=null;
        },
        getTaskSuccess(state, action: PayloadAction<Task []>){
            state.loading=false;
            state.tasks = action.payload;
        },
        getTaskError(state, action: PayloadAction<string>){
            state.loading=false;
            state.error = action.payload;
        },
        updateTask(state){
            state.loading = true;
            state.error=null;
        },
        updateTaskSuccess(state, action : PayloadAction<Task>){
            state.loading = false;
            state.tasks.push(action.payload)
        },
        updateTaskError(state, action : PayloadAction<string>){
            state.loading = false;
            state.error = action.payload;
        },
        deleteTask(state){
            state.loading = true;
            state.error=null;
        },
        deleteTaskSuccess(state, action : PayloadAction<Task>){
            state.loading = false;
            state.tasks.push(action.payload)
        },
        deleteTaskError(state, action : PayloadAction<string>){
            state.loading = false;
            state.error = action.payload;
        },

    }

});
export const {addTask, deleteTask, getTask, updateTask}=taskSlice.actions;
export default taskSlice.reducer;