import React, { useState } from 'react';
import styles from './Similarities.module.css';
import SimilarityCard from './SimilarityCard';

const Similarities = ({ similarities }) => {
    const [showAll, setShowAll] = useState(false);

    const visibleList = showAll ? similarities : similarities.slice(0, 5);

    function handleShowClick() {
        setShowAll(!showAll);
    }

    function similarityCardCB(similarity, index) {
        return (
            <SimilarityCard
                key={index}
                data={similarity}
                id={index}
            />
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Similar Anime</h2>
                <button className={styles.toggle} onClick={handleShowClick}>
                    {showAll ? 'show less' : 'show more'}
                </button>
            </div>

            <hr className={styles.divider}/>

            <div className={styles.grid}>
                {visibleList.map(similarityCardCB)}
            </div>
        </div>
    );
};

export default Similarities;
