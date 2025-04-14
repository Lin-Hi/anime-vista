// src/views/Home/components/Recommendation.jsx
import React from 'react';
import styles from '../HomeView.module.css';
import FavoriteIcon from '@mui/icons-material/FavoriteBorder';
import InfoIcon from '@mui/icons-material/InfoOutlined';

const Recommendation = () => {
    return (
        <div className={styles.recommendationWrapper}>
            <div className={styles.recommendationBanner}>
                <img
                    className={styles.recommendationImage}
                    src="https://wallpaper.forfun.com/fetch/d0/d0b7d6194ff47aea2a7eaddec1d3d33e.jpeg"
                    // src="https://placehold.co/1920x540"
                    alt="Recommendation"
                />
                <div className={styles.recommendationOverlay}>
                    <div className={styles.recommendationText}>
                        <h2 className={styles.title}>Everyday recommendation</h2>
                        <p className={styles.subtitle}>intro</p>
                    </div>
                    <div className={styles.recommendationButtons}>
                        <button className={styles.button}>
                            <FavoriteIcon fontSize="small" />
                            <span>Add to my favorite</span>
                        </button>
                        <button className={styles.button}>
                            <InfoIcon fontSize="small" />
                            <span>Label</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Recommendation;
