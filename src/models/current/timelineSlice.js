import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export function getCurrentSeason() {
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    if (month >= 4 && month <= 6) return { year, season: 'Spring' };
    if (month >= 7 && month <= 9) return { year, season: 'Summer' };
    if (month >= 10 && month <= 12) return { year, season: 'Autumn' };
    return { year, season: 'Winter' };
}

export const fetchAnimeTimeLine = createAsyncThunk(
    'timeline/fetchAnimeTimeLine',
    async () => {
        const {year, season} = getCurrentSeason();

        const query = `
        query {
            Page(page: 1, perPage: 50) {
                media(season: ${season.toUpperCase()}, seasonYear: ${year}, type: ANIME) {
                    id
                    title {
                        romaji
                    }
                    coverImage {
                        large
                    }
                    airingSchedule {
                        edges {
                            node {
                                id
                                airingAt
                                episode
                                mediaId
                                media {
                                    title {
                                        romaji
                                    }
                                    episodes
                                }
                            }
                        }
                    }
                }
            }
        }
    `;
        try{
            const response = await axios.post('https://graphql.anilist.co', {query});
            const seasonAnimeList = response.data.data.Page.media;
            return {
                seasonAnime: seasonAnimeList,
                groupedAnime: groupAnimeByDate(seasonAnimeList)
            };
        }catch (error) {
            console.error('Error fetching anime timeline:', error);
            throw error;
        }
    }
);

export function groupAnimeByDate(animeList) {
    const today = new Date();
    const twoWeeksLater = new Date();
    twoWeeksLater.setDate(today.getDate() + 14);
    const animeByDate = {};

    for (const anime of animeList) {
        for (const edge of anime.airingSchedule.edges) {
            const airingDate = new Date(edge.node.airingAt * 1000);
            if (airingDate >= today && airingDate <= twoWeeksLater) {
                const dateKey = airingDate.toISOString().split('T')[0];

                if (!animeByDate[dateKey]) {
                    animeByDate[dateKey] = {
                        date: dateKey,
                        weekday: airingDate.toLocaleDateString('en-US', {
                            weekday: 'short',
                            timeZone: 'UTC'
                        }),
                        animes: []
                    };
                }

                animeByDate[dateKey].animes.push({
                    title: anime.title.romaji,
                    coverImage: anime.coverImage.large,
                    episode: edge.node.episode,
                    id: anime.id,
                    airingAt: airingDate.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        timeZone: 'UTC'
                    })
                });
            }
        }
    }

    return Object.values(animeByDate).sort((a, b) => a.date.localeCompare(b.date));
}

const timelineSlice = createSlice({
    name:"timeline",
    initialState:{
        seasonAnime: [],
        groupedAnime: [],
        status: 'idle',
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAnimeTimeLine.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchAnimeTimeLine.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.seasonAnime = action.payload.seasonAnime;
                state.groupedAnime = action.payload.groupedAnime;
            })
            .addCase(fetchAnimeTimeLine.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    }
})

export default timelineSlice.reducer;
