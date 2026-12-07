import * as actionTypes from '../redux/actionTypes/taskActionTypes';


export default (prevState = {tasks: []}, action) => {
    switch(action.type){
        case actionTypes.FETCH_TASKS_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.FETCH_TASKS_SUCCESS:
            return Object.assign({}, prevState, {isFetching : failure}, {task: action.data});

        case actionTypes.FETCH_TASKS_FAILURE:
            return Object.assign({}, prevState, {isFetching : true}, {error: action.error});

        case actionTypes.ADD_TASKS_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.ADD_TASKS_SUCCESS:
            return Object.assign({}, prevState, {isFetching : failure}, {task: action.data});

        case actionTypes.ADD_TASKS_FAILURE:
            return Object.assign({}, prevState, {isFetching : true}, {error: action.error});
        
        case actionTypes.UPDATE_TASKS_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.UPDATE_TASKS_SUCCESS:
            return Object.assign({}, prevState, {isFetching : failure}, {task: action.data});

        case actionTypes.UPDATE_TASKS_FAILURE:
            return Object.assign({}, prevState, {isFetching : true}, {error: action.error});

        case actionTypes.DELETE_TASKS_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.DELETE_TASKS_SUCCESS:
            return Object.assign({}, prevState, {isFetching : failure}, {task: action.data});

        case actionTypes.DELETE_TASKS_FAILURE:
            return Object.assign({}, prevState, {isFetching : true}, {error: action.error});
        default:
            return prevState;
    }
}