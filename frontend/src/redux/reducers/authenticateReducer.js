import * as actionTypes from '../actionTypes/userActionTypes';

export default (prevState = {user:null, checked : false, error:null, registered : false}, action)=> {
    switch(action.type){
        case actionTypes.LOGIN_REQUEST:
        case actionTypes.REGISTER_REQUEST:
            return Object.assign({}, prevState, {error:null, registered : false});
        case actionTypes.GET_ME_FAILURE:
            return Object.assign({}, prevState, {user:null, checked:true});
        case actionTypes.LOGIN_SUCCESS:
            case actionTypes.GET_ME_SUCCESS:
            return Object.assign({}, prevState, {user:action.user, checked: true});
        case actionTypes.REGISTER_SUCCESS:
            return Object.assign({}, prevState, {registered:true});
        case actionTypes.LOGIN_FAILURE:
        case actionTypes.REGISTER_FAILURE:
            return Object.assign({}, prevState, {error: action.error});
        case actionTypes.LOGOUT_SUCCESS:
            return Object.assign({}, prevState, {user:null});
        default:
                return prevState;
        
    }
}