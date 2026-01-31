import React from 'react';

const SearchBar = ({ onSearch, onFilter }) => {
    return (
        <div className="controls-container">
            <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                onChange={(e) => onSearch(e.target.value)}
            />
            <select className="filter-select" onChange={(e) => onFilter(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Home">Home</option>
            </select>
        </div>
    );
};

export default SearchBar;