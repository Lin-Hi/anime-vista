import React from 'react';
import ResultCard from './ResultCard';
import styles from '../SearchView.module.css';
import LoadingIndicator from "../../../components/LoadingIndicator.jsx";

const Results = ({ results, loading, error }) => {
  if (error) return <div className={styles.error}>{error}</div>;

    return (
        <>
            {loading && <LoadingIndicator/>}
            {!loading && results.length !== 0 && (
                <div className={styles.resultsGrid}>
                    {results.map((anime) => (
                        <ResultCard key={anime.id} anime={anime}/>
                    ))}
                </div>
            )}
            {!loading && results.length === 0 && (
                <div className={styles.noResults}>
                    <p>No anime found</p>
                </div>
            )}
        </>
    );
};

export default Results;