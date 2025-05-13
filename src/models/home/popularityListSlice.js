// src/models/home/popularityListSlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchPopularityList = createAsyncThunk(
    'popularity/fetchList',
    async () => {
        const query = `
      query {
        Page(page: 1, perPage: 10) {
          media(type: ANIME, sort: POPULARITY_DESC, genre_not_in: ["hentai"]) {
            id
            title {
              romaji
            }
            coverImage {
              large
            }
            startDate {
              year
              month
              day
            }
            description
            genres
            averageScore
          }
        }
      }
    `;

        const response = await axios.post('https://graphql.anilist.co', {
            query
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });

        return response.data.data.Page.media;
    }
);

const popularityListSlice = createSlice({
    name: 'popularityList',
    initialState: {
        list: [],
        status: 'idle',
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPopularityList.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPopularityList.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(fetchPopularityList.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    }
});

export default popularityListSlice.reducer;
