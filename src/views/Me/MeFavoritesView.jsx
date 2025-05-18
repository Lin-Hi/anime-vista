import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import FavoriteCard from './components/FavoriteCard';
import styles from './MeFavouriteView.module.css';
import { useUserFavorites } from '../../firebase/db';
import { getCurrentUser } from '../../firebase/auth';
import Pagination from '../../components/Pagination';
import { setFavoritesPage, setFavoritesTotalPages } from '../../models/me/meSlice';
import LoadingIndicator from "../../components/LoadingIndicator.jsx";

const MeFavouriteView = () => {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const favorites = useUserFavorites();
  const dispatch = useDispatch();
  const { currentPage, totalPages, itemsPerPage } = useSelector((state) => state.me.favorites);

  useEffect(() => {
    const fetchAnimeDataBatch = async (ids) => {
      const query = `
    query ($ids: [Int]) {
      Page(perPage: 50) {
        media(id_in: $ids, type: ANIME) {
          id
          title { romaji }
          coverImage { large }
          description
          averageScore
          episodes
          status
          genres
        }
      }
    }
  `;

      try {
        const response = await fetch('https://graphql.anilist.co', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { ids } }),
        });

        const { data } = await response.json();
        return data?.Page?.media || [];
      } catch (e) {
        console.error("Batch fetch failed:", e);
        return [];
      }
    };


    const loadFavorites = async () => {
      if (!favorites.length) {
        setAnimeList([]);
        dispatch(setFavoritesTotalPages(1));
        setTimeout(()=>{setLoading(false)}, 500);
        return;
      }

      try {
        const totalItems = favorites.length;
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        dispatch(setFavoritesTotalPages(totalPages));

        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageIds = favorites.slice(start, end);

        const animeData = await fetchAnimeDataBatch(pageIds);
        const filtered = animeData.filter(item => item?.coverImage);

        setAnimeList(filtered);
        setError(false);
      } catch (err) {
        console.error('Error fetching favorite anime:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };


    loadFavorites();
  }, [favorites, currentPage, itemsPerPage, dispatch]);

  const handlePageChange = (newPage) => {
    dispatch(setFavoritesPage(newPage));
  };

  // if (!getCurrentUser()) {
  //   return <div className={styles.loading}>Please login to view your favorites</div>;
  // }

  if (loading) {
    return <div className={styles.errorMessage}><LoadingIndicator/></div>;
  }

  if (animeList.length === 0) {
    if (!loading &&!error)
      return <div className={styles.errorMessage}><LoadingIndicator isLoading={false} hasError={true} text={'No favorites added yet'}/></div>;
    return <div className={styles.errorMessage}><LoadingIndicator/></div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.cardsGrid}>
        {animeList.map(anime => (
            anime &&
          <FavoriteCard
            key={anime?.id}
            id={anime?.id}
            image={anime?.coverImage.large}
            title={anime?.title.romaji}
            genres={anime?.genres}
          />
        ))}
      </div>
      <div className={styles.paginationWrapper}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default MeFavouriteView;