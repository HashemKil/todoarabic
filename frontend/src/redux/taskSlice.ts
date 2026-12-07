import type {Task} from "../types/taskType";
import { createSlice, type PayloadAction} from "@reduxjs/toolkit";


const initialState : Task[] = [];


export const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers:{
        addTask(state, action: PayloadAction<Task>){
            const  itemInTask = state.find((item) => item.id === action.payload.id)
            if(!itemInTask){
                state.push({...action.payload})
            }
        },
        removeTask(state, action: PayloadAction<{id: number}>){
            return state.filter((item) => item.id !== action.payload.id);
        }
    }

});
export const {addTask, removeTask}=taskSlice.actions;
export default taskSlice.reducer;