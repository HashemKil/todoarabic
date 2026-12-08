import {all} from 'redux-saga/effects';
import { getTasksTakeLatest, addTasksTakeEvery, updateTasksTakeEvery, deleteTasksTakeEvery } from './taskSaga';
export default function* rootSaga(){
    yield all([
        getTasksTakeLatest(),
        addTasksTakeEvery(),
        updateTasksTakeEvery(),
        deleteTasksTakeEvery()
    ]);
}
//setup the root saga//
