import {all} from 'redux-saga/effects';
import { getTasksTakeLatest, addTasksTakeEvery, updateTasksTakeEvery, deleteTasksTakeEvery } from './taskSaga';
import { loginTakeLatest, registerTakeLatest, getMeTakeLatest, logoutTakeLatest} from './authenticateSaga';
export default function* rootSaga(){
    yield all([
        getTasksTakeLatest(),
        addTasksTakeEvery(),
        updateTasksTakeEvery(),
        deleteTasksTakeEvery(),
        loginTakeLatest(),
        registerTakeLatest(),
        getMeTakeLatest(),
        logoutTakeLatest()
    ]);
}
//setup the root saga//
