import React from 'react';
import '../styles/global.css';
import miku_loading from '../assets/miku-loading.gif'

const LoadingIndicator = () => {
    return (
        <div className="loadingContainer">
            <h3 className="loadingText">Just a moment... Miku is spinning up the data!</h3>
            <img src={miku_loading} alt="Loading..." />
        </div>
    );
};

export default LoadingIndicator;
