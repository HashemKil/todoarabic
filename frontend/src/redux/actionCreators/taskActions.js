import * as actionTypes from '../actionTypes/taskActionTypes.js'

export function getTasks(){
    return {type: actionTypes.FETCH_TASKS_REQUEST}
}

export function getTasksSuccess(tasks){
    return {type: actionTypes.FETCH_TASKS_SUCCESS, tasks}
}

export function getTasksError(error){
    return {type: actionTypes.FETCH_TASKS_FAILURE, error}
}

export function addTasks(tasks){
    return {type: actionTypes.ADD_TASK_REQUEST, tasks}
}

export function addTasksSuccess(tasks){
    return {type: actionTypes.ADD_TASK_SUCCESS, tasks}
}

export function addTasksError(error){
    return {type: actionTypes.ADD_TASK_FAILURE, error}
}

export function updateTasks(id, tasks){
    return {type: actionTypes.UPDATE_TASK_REQUEST, id, tasks}
}

export function updateTasksSuccess(tasks){
    return {type: actionTypes.UPDATE_TASK_SUCCESS, tasks}
}

export function updateTasksError(error){
    return {type: actionTypes.UPDATE_TASK_FAILURE, error}
}

export function deleteTasks(id){
    return {type: actionTypes.DELETE_TASK_REQUEST, id}
}

export function deleteTasksSuccess(id){
    return {type: actionTypes.DELETE_TASK_SUCCESS, id}
}

export function deleteTasksError(error){
    return {type: actionTypes.DELETE_TASK_FAILURE,error}
}