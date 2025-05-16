// src/components/layout/TopBar.jsx
import React from 'react';
import SearchBar from './SearchBar';
import Person2RoundedIcon from '@mui/icons-material/Person2Rounded';
import './TopBar.css';
import {useNavigate} from "react-router";


const TopBar = () => {
    const navigate = useNavigate();

    function handleClickHome() {
        navigate(`/`);
    }
    function handleClickUser() {
        navigate(`/me`);
    }
    return (
        <header className="topbar">
            <div className="topbar-logo" onClick={handleClickHome}>AnimeVista</div>
            <SearchBar onSearch={handleSearch} />
            <div>
                <button className="user-button">
                    <Person2RoundedIcon className="user-icon" onClick={handleClickUser}/>
                </button>
            </div>
        </header>
    );
};

const handleSearch = (keyword) => {
    console.log('Searching for:', keyword);
};

export default TopBar;
