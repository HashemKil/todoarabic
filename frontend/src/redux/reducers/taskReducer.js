import * as actionTypes from '../actionTypes/taskActionTypes';


export default (prevState = {tasks: [], isFetching: false, error:null}, action) => {
    switch(action.type){
        case actionTypes.FETCH_TASKS_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.FETCH_TASKS_SUCCESS:
            return Object.assign({}, prevState, {isFetching : false}, {tasks: action.tasks});

        case actionTypes.FETCH_TASKS_FAILURE:
            return Object.assign({}, prevState, {isFetching : false}, {error: action.error});

        case actionTypes.ADD_TASK_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.ADD_TASK_SUCCESS:
            return Object.assign({}, prevState, {isFetching : false}, {tasks: [...prevState.tasks, action.tasks]});

        case actionTypes.ADD_TASK_FAILURE:
            return Object.assign({}, prevState, {isFetching : false}, {error: action.error});
        
        case actionTypes.UPDATE_TASK_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.UPDATE_TASK_SUCCESS:
            return Object.assign({}, prevState, {isFetching : false}, {tasks: prevState.tasks.map((task) => task.id === action.tasks.id ? action.tasks : task)});

        case actionTypes.UPDATE_TASK_FAILURE:
            return Object.assign({}, prevState, {isFetching : false}, {error: action.error});

        case actionTypes.DELETE_TASK_REQUEST:
            return Object.assign({}, prevState, {isFetching : true});

        case actionTypes.DELETE_TASK_SUCCESS:
            return Object.assign({}, prevState, {isFetching : false}, {tasks: prevState.tasks.filter((task) => task.id !== action.id)});

        case actionTypes.DELETE_TASK_FAILURE:
            return Object.assign({}, prevState, {isFetching : false}, {error: action.error});
        default:
            return prevState;
    }
}