import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: {
    currentPage: 1,
    totalPages: 1,
    itemsPerPage: 10,
  },
  activities: {
    currentPage: 1,
    totalPages: 1,
    itemsPerPage: 5,
  }
};

const meSlice = createSlice({
  name: 'me',
  initialState,
  reducers: {
    setFavoritesPage(state, action) {
      state.favorites.currentPage = action.payload;
    },
    setFavoritesTotalPages(state, action) {
      state.favorites.totalPages = action.payload;
    },
    setActivitiesPage(state, action) {
      state.activities.currentPage = action.payload;
    },
    setActivitiesTotalPages(state, action) {
      state.activities.totalPages = action.payload;
    }
  }
});

export const {
  setFavoritesPage,
  setFavoritesTotalPages,
  setActivitiesPage,
  setActivitiesTotalPages
} = meSlice.actions;

export default meSlice.reducer; 