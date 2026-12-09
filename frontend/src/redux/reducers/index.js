import {combineReducers} from 'redux';
import taskReducer from './taskReducer';
import authenticateReducer from './authenticateReducer';

const reducer = combineReducers({
    tasks:taskReducer,
    auth: authenticateReducer
});
export default reducer;

//set up root reducer