import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
//import { firestore } from '../../firebase';

export const fetchUserFavorites = createAsyncThunk(
  'user/fetchFavorites',
  async (userId) => {
    const docRef = firestore.collection('users').doc(userId);
    const doc = await docRef.get();
    return doc.data().favorites;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userData: null,
    favorites: [],
    status: 'idle'
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserFavorites.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUserFavorites.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.favorites = action.payload;
      });
  }
});

export default userSlice.reducer;
