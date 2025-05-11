import { configureStore } from '@reduxjs/toolkit';
import popularityListReducer from '../models/home/popularityListSlice';
import timelineSlice from '../models/current/timelineSlice';
import listSlice from '../models/current/listSlice';
import rankingReducer from '../models/rank/rankingSlice';
import loginReducer from '../models/authentication/loginSlice';

const store = configureStore({
    reducer: {
        popularityList: popularityListReducer,
        timeline: timelineSlice,
        list: listSlice,
        ranking: rankingReducer,
        login: loginReducer,
    }
});

export default store;
