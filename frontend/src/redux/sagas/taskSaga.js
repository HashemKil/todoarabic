import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import * as actionTypes from '../actionTypes/taskActionTypes';
import * as actionCreators from '../actionCreators/taskActions';
import apiClient from '../../services/api-client';


const API_ENDPOINT_TASKS = 'http://localhost:3000/api/tasks';


function* getTasks() {
    try{
        let tasks = yield call(() => fetch(API_ENDPOINT_TASKS).then(response => response.json()));
        yield put(actionCreators.getTasksSuccess(tasks));
    }
    catch(error){
        yield put(actionCreators.getTasksError(error.message));
    }
}



function* addTasks(){
    try{
        let task = yield call(()=>fetch(API_ENDPOINT_TASKS, {method: 'POST', headers:{'Content-Type': 'application/json'}, body: JSON.stringify(actionCreators.tasks)}).then(response=>response.json()));
        yield put(actionCreators.addTasksSuccess(task));
    }
    catch(error){
        yield put (actionCreators.addTasksError(error.message));
    }
}


function* updateTasks(){
    try{
        let task = yield call(()=>fetch(`${API_ENDPOINT_TASKS}/${actionCreators.id}`, {method: 'PATCH', headers:{'Content-Type': 'application/json'}, body: JSON.stringify(action.tasks)}).then(response=>response.json()));
        yield put(actionCreators.updateTasksSuccess(task));
    }
    catch(error){
        yield put(actionCreators.updateTasksError(error.message));
    }
}



function* deleteTasks(){
    try{
        yield call(()=>fetch(`${API_ENDPOINT_TASKS}/${action.id}`, {method:'DELETE'}));
        yield put(actionCreators.deleteTasksSuccess(action.id));
    }
    catch(error){
        yield put(actionCreators.deleteTasksError(error.message));
    }
}