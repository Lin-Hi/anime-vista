// src/components/layout/TopBar.jsx
import React from 'react';
import SearchBar from './SearchBar';
import Person2RoundedIcon from '@mui/icons-material/Person2Rounded';
import './TopBar.css';

const TopBar = () => {
    return (
        <header className="topbar">
            <div className="topbar-logo">AnimeVista</div>
            <SearchBar onSearch={handleSearch} />
            <div>
                <button className="user-button"><Person2RoundedIcon/></button>
            </div>
        </header>
    );
};

const handleSearch = (keyword) => {
    console.log('Searching for:', keyword);
};

export default TopBar;
