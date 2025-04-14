// src/components/layout/SearchBar.jsx
import React from 'react';
import './SearchBar.css';
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

const SearchBar = ({ placeholder = 'Search anime...', onSearch }) => {
    return (
        <div className="search-bar">
            <FilterAltRoundedIcon className="search-icon"/>
            <input
                className="search-input"
                type="text"
                placeholder={placeholder}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && onSearch) onSearch(e.target.value);
                }}
            />
            <button className="search-button" onClick={() => onSearch?.(document.querySelector('.search-input').value)}>
                <SearchRoundedIcon/>
            </button>
        </div>
    );
};

export default SearchBar;
