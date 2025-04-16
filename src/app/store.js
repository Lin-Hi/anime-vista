import { configureStore } from '@reduxjs/toolkit';
import popularityListReducer from '../models/home/popularityListSlice';
import loginReducer from '../models/authentication/loginSlice';

const store = configureStore({
    reducer: {
        popularityList: popularityListReducer,
        login: loginReducer,
    }
});

export default store;
