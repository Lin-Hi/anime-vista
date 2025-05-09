import { configureStore } from '@reduxjs/toolkit';
import popularityListReducer from '../models/home/popularityListSlice';
import timelineSlice from '../models/current/timelineSlice';
import listSlice from '../models/current/listSlice';

const store = configureStore({
    reducer: {
        popularityList: popularityListReducer,
        timeline: timelineSlice,
        list: listSlice,
    }
});

export default store;
