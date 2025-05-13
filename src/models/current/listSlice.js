import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

function getCurrentSeason() {
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    if (month >= 4 && month <= 6) return { year, season: 'Spring' };
    if (month >= 7 && month <= 9) return { year, season: 'Summer' };
    if (month >= 10 && month <= 12) return { year, season: 'Autumn' };
    return { year, season: 'Winter' };
}

export const fetchAnimeList = createAsyncThunk(
    'list/fetchAnimeList',
    async ({ page = 1, perPage = 20 } = {}) => {
        const { year, season } = getCurrentSeason();

        const query = `
        query($page: Int, $perPage: Int) {
            Page(page: $page, perPage: $perPage) {
                pageInfo {
                    total
                    currentPage
                    lastPage
                }
                media(
                        season: ${season.toUpperCase()},
                        seasonYear: ${year},
                        type: ANIME,
                        sort: [TRENDING_DESC, POPULARITY_DESC]
                        genre_not_in: ["hentai"]) {
                    id
                    title {
                        romaji
                    }
                    coverImage {
                        large
                    }
                    averageScore
                    description(asHtml: false)
                    episodes
                    nextAiringEpisode {
                        episode
                    }
                    genres
                }
            }
        }
        `;
        try {
            const response = await axios.post('https://graphql.anilist.co', {
                query,
                variables: { page, perPage },
            });
            const seasonAnimeList = response.data.data.Page.media;
            return {
                seasonAnime: seasonAnimeList,
                currentPage: response.data.data.Page.pageInfo.currentPage,
                totalPages: response.data.data.Page.pageInfo.lastPage,
            };
        } catch (error) {
            console.error('Error fetching anime list:', error);
            throw error;
        }
    }
);

const listSlice = createSlice({
    name: "list",
    initialState: {
        seasonAnime: [],
        status: 'idle',
        error: null,
        currentPage: 1,
        totalPages: 1,
    },
    reducers: {
        setListPage: (state, action) => {
            state.currentPage = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAnimeList.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchAnimeList.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.seasonAnime = action.payload.seasonAnime;
                state.currentPage = action.payload.currentPage;
                state.totalPages = Math.min(action.payload.totalPages, 5);
            })
            .addCase(fetchAnimeList.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    }
})

export const { setListPage } = listSlice.actions;
export default listSlice.reducer;