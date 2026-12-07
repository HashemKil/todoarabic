import { delay, takeEvery } from "redux-saga/effects";
import { fork, call, put, spawn, take} from 'redux-saga/effects'
import * as actionTypes from '../actionTypes/taskActionTypes'
import { getTasks } from "../actionCreators/taskActions";
import { all } from "axios";
import * as actions from './redux/actionCreators/taskActions';


const API_ENDPOINT_TASKS = 'http://localhost:3000/api/tasks';


function* getData() {
    yield take(actionTypes.FETCH_TASKS_REQUEST);
    yield fork(fetchResource, API_ENDPOINT_TASKS, {type: actionTypes.FETCH_TASKS_SUCCESS});
}

function* fetchResource(resource, successAction){
    const data = yield call(() => fetch(resource).then(r=> r.json()));
    successAction.data = data;
    console.log(successAction);
    yield put(successAction)
}

export function* runGetData() {
    yield all[getData()]
}
export default taskSaga;