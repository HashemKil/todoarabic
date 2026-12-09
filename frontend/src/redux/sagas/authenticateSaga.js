import {call, put, takeLatest} from 'redux-saga/effects';
import * as actionTypes from '../actionTypes/authActionTypes';
import *  as actionTypes from '../actionCreators/authenticateActoins'

const API_ENDPOINT_AUTH = 'http://localhost:3000/api/auth';

function* login(action){
    try{
        const response = yield call() => fetch(`${API_ENDPOINT_AUTH}/login`, {
            method : 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            body: JSON.stringify({email: actionTypes.email, password: action.password}),
        })
        const data = yield call(() => response.json());
        if(!response.ok){
            yield put(actionCreators.loginError(data.message));
            return;
        }
        yield put(actionCreators.loginSuccess(data));
    }
    catch(error){
        yield put(actionCreators.loginError(error.message));
    }
}

function* getMe(){
    try{
        const response = yield call(()=> fetch(`${API_ENDPOINT_AUTH}/me`,{
            credentials: 'include'
        }));
        if(!response.ok){
            yield put(actionCreators.getMeError());
            return;
        }
        const user = yield call(()=> response.json());
        yield put(actionCreators.getMeSuccess(user));
    }
    catch{
        yield put(actionCreators.getMeError());
    }
}

function* logout(){
    try{
        yield call(()=> fetch(`${API_ENDPOINT_AUTH}/logout`,{
            method: 'POST',
            credentials: 'include',
        }));
    }
    finally{
        yield put(actionCreators.logoutSuccess());
    }
}

export function* loginTakeLatest(){
    yield takeLatest(actionTypes.LOGIN_REQUEST, login)
}
export function* registerTakeLatest(){
    yield takeLatest(actionTypes.REGISTER_REQUEST, register);
}
export function* getMeTakeLatest(){
    yield takeLatest(actionTypes.GET_ME_REQUEST, getMe);
}
export function* logoutTakeLatest(){
    yield takeLatest(actionTypes.LOGOUT_REQUEST, logout);
}