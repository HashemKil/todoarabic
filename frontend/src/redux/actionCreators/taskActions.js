import * as actionTypes from '../actionTypes/taskActionTypes.js'

export function getTasks(){
    return {type: actionTypes.FETCH_TASKS_REQUEST}
}

export function getTasksSuccess(tasks){
    return {type: actionTypes.FETCH_TASKS_SUCCESS, payload:tasks}
}

export function getTasksError(error){
    return {type: actionTypes.FETCH_TASKS_FAILURE, payload:error}
}

export function addTasks(tasks){
    return {type: actionTypes.ADD_TASK_REQUEST}
}

export function addTasksSuccess(tasks){
    return {type: actionTypes.ADD_TASK_SUCCESS, payload:tasks}
}

export function addTasksError(error){
    return {type: actionTypes.ADD_TASK_FAILURE, payload:error}
}

export function updateTasks(id, tasks){
    return {type: actionTypes.UPDATE_TASK_REQUEST}
}

export function updateTasksSuccess(tasks){
    return {type: actionTypes.UPDATE_TASK_SUCCESS, payload:tasks}
}

export function updateTasksError(error){
    return {type: actionTypes.UPDATE_TASK_FAILURE, payload:error}
}

export function deleteTasks(id){
    return {type: actionTypes.DELETE_TASK_REQUEST}
}

export function deleteTasksSuccess(tasks){
    return {type: actionTypes.DELETE_TASK_SUCCESS, payload:tasks}
}

export function deleteTasksError(error){
    return {type: actionTypes.DELETE_TASK_FAILURE, payload:error}
}