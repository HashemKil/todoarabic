import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import * as actionTypes from '../actionTypes/taskActionTypes';
import * as actionCreators from '../actionCreators/taskActions';


const API_ENDPOINT_TASKS = 'http://localhost:3000/api/tasks';


function* getTasks() {
    try{
        let tasks = yield call(() => fetch(API_ENDPOINT_TASKS, {credentials: 'include'}).then(response => response.json()));
        yield put(actionCreators.getTasksSuccess(tasks));
    }
    catch(error){
        yield put(actionCreators.getTasksError(error.message));
    }
}



function* addTasks(action){
    try{
        console.log("shakir AG");
        
        let task = yield call(()=>fetch(API_ENDPOINT_TASKS, {method: 'POST', headers:{'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify(action.tasks)}).then(response=>response.json()));
        yield put(actionCreators.addTasksSuccess(task));
    }
    catch(error){
        yield put (actionCreators.addTasksError(error.message));
    }
}


function* updateTasks(action){
    try{
        let task = yield call(()=>fetch(`${API_ENDPOINT_TASKS}/${action.id}`, {method: 'PATCH', headers:{'Content-Type': 'application/json'}, credentials : 'include' ,body: JSON.stringify(action.tasks)}).then(response=>response.json()));
        yield put(actionCreators.updateTasksSuccess(task));
    }
    catch(error){
        yield put(actionCreators.updateTasksError(error.message));
    }
}



function* deleteTasks(action){
    try{
        yield call(()=>fetch(`${API_ENDPOINT_TASKS}/${action.id}`, {method:'DELETE', credentials:'include'}));
        yield put(actionCreators.deleteTasksSuccess(action.id));
    }
    catch(error){
        yield put(actionCreators.deleteTasksError(error.message));
    }
}

export function* getTasksTakeLatest(){
    yield takeLatest(actionTypes.FETCH_TASKS_REQUEST,getTasks);
}
export function* addTasksTakeEvery(){
    yield takeEvery(actionTypes.ADD_TASK_REQUEST, addTasks);
}
export function* updateTasksTakeEvery(){
    yield takeEvery(actionTypes.UPDATE_TASK_REQUEST, updateTasks);
}
export function* deleteTasksTakeEvery() {
    yield takeEvery(actionTypes.DELETE_TASK_REQUEST, deleteTasks);
}