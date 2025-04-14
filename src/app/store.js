import { configureStore } from '@reduxjs/toolkit';
import popularityListReducer from '../models/home/popularityListSlice';

const store = configureStore({
    reducer: {
        popularityList: popularityListReducer,
    }
});

export default store;
