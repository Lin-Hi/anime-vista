const year = new Date().getFullYear();
const month = new Date().getMonth() + 1;
export function getCurrentSeason() {
    if (month >= 4 && month <= 6) {
        return `${year} Spring`;
    }
    if (month >= 7 && month <= 9) {
        return `${year} Summer`;
    }
    if (month >= 10 && month <= 12) {
        return `${year} Autumn`;
    }
    if (month >= 1 && month <= 3) {
        return `${year} Winter`;
    }
}

export async function getCurrentSeasonAnime() {
    const currentSeasonAnimeQuery = `
        query {
            Page(page: 1, perPage: 50) {
                media(season: ${getCurrentSeason().split(" ")[1].toUpperCase()}, seasonYear: ${year}, type: ANIME) {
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

    const response = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            query: currentSeasonAnimeQuery,
        }),
    });

    if (!response.ok) {
        throw new Error('Failed to fetch current season anime');
    }

    const data = await response.json();
    return data.data.Page.media;
}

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
