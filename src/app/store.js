import { configureStore } from '@reduxjs/toolkit';
import popularityListReducer from '../models/home/popularityListSlice';
import timelineSlice from '../models/current/timelineSlice';

const store = configureStore({
    reducer: {
        popularityList: popularityListReducer,
        timeline: timelineSlice,
    }
});

export default store;
