// src/views/Home/components/PopularityListItem.jsx
import React from 'react';
import styles from '../HomeView.module.css';

const PopularityListItem = ({ anime }) => {
    const stars = Array.from({ length: anime.rating }, (_, i) => (
        <div key={i} className={styles.star} />
    ));

    return (
        <div className={styles.popularityItem}>
            <img
                src={anime.image}
                alt={anime.title}
                className={styles.thumbnail}
            />

            <div className={styles.itemContent}>
                <div className={styles.itemTitleRow}>
                    <h3 className={styles.itemTitle}>{anime.title}</h3>
                    <div className={styles.stars}>{stars}</div>
                </div>
                <span className={styles.category}>{anime.category}</span>
                <p
                    className={styles.description}
                    dangerouslySetInnerHTML={{ __html: anime.description?.replace(/(<br\s*\/?>\s*){2,}/gi, '<br>') }}
                ></p>
            </div>

            <div className={styles.actionIcon}>
                <div className={styles.actionPlaceholder}></div>
            </div>
        </div>
    );
};

export default PopularityListItem;
