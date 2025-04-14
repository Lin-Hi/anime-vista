// src/views/Home/components/PopularityList.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPopularityList } from '../../../models/home/popularityListSlice';
import PopularityListItem from './PopularityListItem';
import styles from '../HomeView.module.css';

const PopularityList = () => {
    const dispatch = useDispatch();
    const { list, status, error } = useSelector((state) => state.popularityList);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPopularityList());
        }
    }, [status, dispatch]);

    if (status === 'loading') return <p>Loading...</p>;
    if (status === 'failed') return <p>Error: {error}</p>;

    return (
        <div className={styles.popularityList}>
            {list.map((anime) => (
                <PopularityListItem
                    key={anime.id}
                    anime={{
                        id: anime.id,
                        title: anime.title.romaji,
                        image: anime.coverImage.large,
                        category: `${anime.genres[0] || 'Unknown'} • ${anime.startDate.year}-${anime.startDate.month}-${anime.startDate.day}`,
                        // description: anime.description?.replace(/<[^>]*>?/gm, '').slice(0, 1000) + '...',
                        description: anime.description?.length>500? anime.description?.slice(0, 1000) + '...': anime.description,
                        rating: Math.round((anime.averageScore || 0) / 20), // 1-5 星
                    }}
                />
            ))}
        </div>
    );
};

export default PopularityList;
