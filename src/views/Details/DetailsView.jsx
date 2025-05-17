import React, {useState, useEffect} from 'react';
import Introduction from './components/Introduction';
import Parameters from './components/Parameters';
import Characters from './components/Characters';
import Staffs from './components/Staffs';
import Similarities from './components/Similarities';
import Comments from './components/Comments';
import Statistics from './components/Statistics';

import styles from './DetailsView.module.css';
import {
    listenToComments,
    useUserFavorites
} from "../../firebase/db.js";
import {isLoggedIn} from "../../firebase/auth.js";

const DetailsView = ({anime}) => {
    if (!anime) return;

    function capitalizeFirstLetter(string) {
        return string?.charAt(0).toUpperCase() + string?.slice(1).toLowerCase();
    }

    function filterTags(tags) {
        return tags
            ?.filter(tag => tag.category !== 'Sexual Content')
            .filter(tag => !tag.name.toLowerCase().includes('sex'))
            .sort((a, b) => b.rank - a.rank)
            .slice(0, 5)
            .map(tag => tag.name) || []
    }

    const favorites = useUserFavorites();

    const [introduction, setIntroduction] = useState(null);
    useEffect(() => {
        setIntroduction({
            id: anime.id,
            title: anime.title.romaji,
            altTitle: anime.title.native,
            coverImage: anime.coverImage.large,
            isFavorite: favorites.includes(anime.id),
            startDate: `${anime.startDate?.year}-${anime.startDate?.month}-${anime.startDate?.day}`,
            status: capitalizeFirstLetter(anime.status),
            nextEpisode: anime.nextAiringEpisode?.episode,
            description: anime.description,
            tags: filterTags(anime.tags),
        })
    }, [anime, favorites.length]);

    const testIntroduction = {
        title: 'Test Title',
        altTitle: 'Test Alt Title',
        coverImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx185736-Ci6AiGwjKKtp.jpg',
        isFavorite: true,
        startDate: '2023-10-12',
        nextEpisode: 2,
        description: 'This is a test description for the anime.',
        tags: ['Action', 'Adventure', 'Fantasy'],
    }

    function animeParams(anime) {
        function getTimeDifferenceString(targetTimestamp) {
            const now = new Date();
            const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const targetDate = new Date(targetTimestamp * 1000);

            const nowInTZ = new Date(now.toLocaleString('en-US', {timeZone}));
            const targetInTZ = new Date(targetDate.toLocaleString('en-US', {timeZone}));

            let diff = targetInTZ - nowInTZ;

            if (diff < 0) return null;

            const minutes = Math.floor(diff / (1000 * 60)) % 60;
            const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));

            return `${days}d ${hours}h ${minutes}m`;
        }

        // Airing, Format, Episodes, Episode Duration, Status,
        // Start Date, End Date, Season, Average Score, Mean Score,
        // Popularity, Favorites, Studios, Producers, Source
        // Hashtag, Genres, Romaji, English, Native, Synonyms
        return [
            {label: 'Airing', value: getTimeDifferenceString(anime.nextAiringEpisode?.airingAt)},
            {label: 'Format', value: anime.format},
            {label: 'Episodes', value: anime.episodes},
            {label: 'Episode Duration', value: `${anime.duration} min`},
            {label: 'Status', value: capitalizeFirstLetter(anime.status)},
            {label: 'Start Date', value: `${anime.startDate?.year}-${anime.startDate?.month}-${anime.startDate?.day}`},
            {label: 'End Date', value: `${anime.endDate?.year}-${anime.endDate?.month}-${anime.endDate?.day}`},
            {label: 'Season', value: `${capitalizeFirstLetter(anime.season)} ${anime.seasonYear}`},
            {label: 'Average Score', value: `${anime.averageScore}%`},
            {label: 'Mean Score', value: `${anime.meanScore}%`},
            {label: 'Popularity', value: anime.popularity},
            {label: 'Favorites', value: anime.favourites},
            {label: 'Studios', value: anime.studios?.nodes.slice(0, 1)?.map(studio => studio.name).join('\n')},
            {label: 'Producers', value: anime.studios?.nodes.slice(1)?.map(producer => producer.name).join('\n')},
            {label: 'Source', value: capitalizeFirstLetter(anime.source)},
            {label: 'Hashtag', value: anime.hashtag},
            {label: 'Genres', value: anime.genres?.join('\n')},
            {label: 'Romaji', value: anime.title.romaji},
            {label: 'English', value: anime.title.english},
            {label: 'Native', value: anime.title.native},
            {label: 'Synonyms', value: anime.synonyms?.join('\n')},
        ];
    }

    function animeStatistics(anime) {
        function rankingCB(ranking) {
            return `#${ranking.rank} ` +
                `${ranking.context.split(' ').map(capitalizeFirstLetter).join(' ')} ` +
                `${ranking.season ? `(${capitalizeFirstLetter(ranking.season)}) ` : ''}` +
                `${ranking.year}`
        }

        return {
            rating: {
                score: anime.averageScore || null,
                prizes: anime.rankings?.filter(ranking => ranking.type === 'RATED').map(rankingCB) || [],
            },
            popularity: {
                score: anime.popularity || null,
                prizes: anime.rankings?.filter(ranking => ranking.type === 'POPULAR').map(rankingCB) || [],
            },
            favorites: {
                score: anime.favourites || null,
            }
        }
    }

    const testStatistics = {
        rating: {
            score: 66,
            prizes: [
                '#53 Highest Rated 2025',
                '#27 Highest Rated Spring 2025',
            ]
        },
        popularity: {
            score: 9752,
            prizes: [
                '#47 Most Popular 2025',
                '#14 Most Popular Spring 2025',
            ]
        },
        favorites: {
            score: 1234
        }
    }

    function animeCharacters(anime) {
        function characterEdgeCB(edge) {
            let nativeName = edge.node.name.native;
            let fullName = edge.node.name.full;

            if (!nativeName && fullName) {
                nativeName = fullName
                fullName = ''
            } else if (!nativeName && !fullName) {
                nativeName = 'N/A'
                fullName = ''
            }

            return {
                nativeName: nativeName,
                fullName: fullName,
                image: edge.node.image.large,
                role: capitalizeFirstLetter(edge.role),
                cv: edge.voiceActors?.[0]?.name?.full || null,
            }
        }

        return anime.characters.edges?.map(characterEdgeCB) || []
    }

    const testCharacters = [
        {
            nativeName: 'Test name native 1',
            fullName: 'Test name full',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Main',
            cv: 'Test CV 1',
        }, {
            nativeName: 'test name native 2',
            fullName: 'test name full 2',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Supporting',
            cv: 'test CV 2',
        }, {
            nativeName: 'test name native 3',
            fullName: 'test name full 3',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Background',
            cv: 'test CV 3',
        }, {
            nativeName: 'test name native 4',
            fullName: 'test name full 4',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Main',
            cv: 'test CV 4',
        }, {
            nativeName: 'test name native 5',
            fullName: 'test name full 5',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Supporting',
            cv: 'test CV 5',
        }, {
            nativeName: 'test name native 6',
            fullName: 'test name full 6',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Background',
            cv: 'test CV 6',
        }, {
            nativeName: 'test name native 7',
            fullName: 'test name full 7',
            image: 'https://s4.anilist.co/file/anilistcdn/character/large/b126087-Etax9gdag1rl.png',
            role: 'Main',
            cv: 'test CV 7',
        }
    ]

    function animeStaffs(anime) {
        function staffEdgeCB(edge) {
            return {
                role: edge.role,
                name: edge.node.name.full || 'N/A',
                image: edge.node.image.large,
            }
        }

        return anime.staff.edges?.map(staffEdgeCB) || []
    }

    const testStaffs = [
        {
            role: 'Director',
            name: 'Test Director 1',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Writer',
            name: 'Test Writer 1',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Character Designer',
            name: 'Test Character Designer 1',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Music',
            name: 'Test Music 1',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Director',
            name: 'Test Director 2',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Writer',
            name: 'Test Writer 2',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Character Designer',
            name: 'Test Character Designer 2',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }, {
            role: 'Music',
            name: 'Test Music 2',
            image: 'https://s4.anilist.co/file/anilistcdn/staff/large/n119341-rDiaRaVrQVyJ.png'
        }
    ]

    const [similarities, setSimilarities] = useState(null);
    useEffect(() => {
        const nodes = anime.recommendations?.nodes || [];
        const results = nodes.map((similarity) => {
            const media = similarity.mediaRecommendation;
            return {
                id: media.id,
                image: media.coverImage.large,
                title: media.title.romaji,
                isFavorite: favorites.includes(media.id),
                tags: filterTags(media.tags),
            };
        });

        setSimilarities(results);
    }, [anime, favorites]);

    const [comments, setComments] = useState(null);
    useEffect(() => {
        const unsubscribe = listenToComments(anime.id, (commentList) => {
            setComments({
                userInfo: { isLogin: isLoggedIn() },
                comments: commentList
            });
        });

        return () => unsubscribe();
    }, [anime]);


    const testComments = {
        userInfo: {
            isLogin: true,
        },
        comments: [
            {
                id: 1,
                username: 'test user name 1',
                text: 'test comment text',
                avatar: 'https://i.pinimg.com/736x/13/8c/93/138c93cd2cf946e4a58c04d77c347fb6.jpg',
                likes: 10,
                hasLiked: true,
            }, {
                id: 2,
                username: 'test user name 2',
                text: `this is a ${'very '.repeat(100)}long comment text`,
                avatar: 'https://i.pinimg.com/736x/13/8c/93/138c93cd2cf946e4a58c04d77c347fb6.jpg',
                likes: 10,
                hasLiked: false,
            }, {
                id: 3,
                username: 'test user name 3',
                text: `this is a ${'very '.repeat(100)}long comment text`,
                avatar: 'https://i.pinimg.com/736x/13/8c/93/138c93cd2cf946e4a58c04d77c347fb6.jpg',
                likes: 10,
                hasLiked: false,
            },
        ].concat(Array.from({length: 97}, (_, index) => ({
            id: index + 4,
            username: `test user name ${index + 4}`,
            text: 'test comment text',
            avatar: 'https://i.pinimg.com/736x/13/8c/93/138c93cd2cf946e4a58c04d77c347fb6.jpg',
            likes: 10,
            hasLiked: false,
        })))
    }


    return (
        <div className={styles.container}>
            <div className={styles.top}>
                {introduction && <Introduction introduction={introduction}/>}
            </div>

            <div className={styles.middle}>
                <div className={styles.left}>
                    <Parameters parameters={animeParams(anime)}/>
                </div>
                <div className={styles.right}>
                    <Statistics statistics={animeStatistics(anime)}/>
                    <Characters characters={animeCharacters(anime)}/>
                    <Staffs staffs={animeStaffs(anime)}/>
                    {similarities && <Similarities similarities={similarities}/>}
                </div>
            </div>

            <div className={styles.bottom}>
                {comments && (
                    <div className={styles.bottom}>
                        <Comments animeId={anime.id} comments={comments}/>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DetailsView;
