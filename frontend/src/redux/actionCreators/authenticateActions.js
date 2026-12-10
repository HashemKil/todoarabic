import *  as actionTypes from '../actionTypes/userActionTypes';

export function login(email, password){
    return {type: actionTypes.LOGIN_REQUEST, email, password}
}
export function loginSuccess(user){
    return {type: actionTypes.LOGIN_SUCCESS, user}; // will carry the user instead of a token.
}
export function loginError(error){
    return {type: actionTypes.LOGIN_FAILURE, error};
}

export function register(name, email, password){
    return {type: actionTypes.REGISTER_REQUEST, name, email, password}
}
export function registerSuccess(){
    return {type: actionTypes.REGISTER_SUCCESS};
}
export function registerError(error){
    return {type: actionTypes.REGISTER_FAILURE, error};
}

export function getMe(){
    return {type: actionTypes.GET_ME_REQUEST}
}
export function getMeSuccess(user){
    return {type: actionTypes.GET_ME_SUCCESS, user};
}
export function getMeError(){
    return {type: actionTypes.GET_ME_FAILURE};
}

export function logout(){
    return {type: actionTypes.LOGOUT_REQUEST}
}

export function logoutSuccess(){
    return {type: actionTypes.LOGOUT_SUCCESS}
}