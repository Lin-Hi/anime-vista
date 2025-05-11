import { configureStore } from '@reduxjs/toolkit';
import popularityListReducer from '../models/home/popularityListSlice';
import rankingReducer from '../models/rank/rankingSlice';

const store = configureStore({
    reducer: {
        popularityList: popularityListReducer,
        ranking: rankingReducer,
    }
});

export default store;
