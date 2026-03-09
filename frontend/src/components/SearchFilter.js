import React from 'react';

function SearchFilter({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  listingType,
  setListingType,
  priceRange,
  setPriceRange,
  selectedCity,
  setSelectedCity,
  categories,
  cities
}) {
  return (
    <div className="search-filter-container">
      {/* Search Bar */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search properties by name or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button 
            className="clear-search"
            onClick={() => setSearchQuery('')}
          >
            ✕
          </button>
        )}
      </div>

      {/* Filters Row */}
      <div className="filters-row">
        {/* Category Filter */}
        <div className="filter-group">
          <label>Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Listing Type Filter */}
        <div className="filter-group">
          <label>Type</label>
          <select
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="bid">For Bid</option>
            <option value="rent">For Rent</option>
          </select>
        </div>

        {/* City Filter */}
        <div className="filter-group">
          <label>City</label>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Price Range Filter */}
        <div className="filter-group">
          <label>Price Range</label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Prices</option>
            <option value="0-50000">Under ₹50K</option>
            <option value="50000-100000">₹50K - ₹1L</option>
            <option value="100000-250000">₹1L - ₹2.5L</option>
            <option value="250000-500000">₹2.5L - ₹5L</option>
            <option value="500000-1000000">₹5L - ₹10L</option>
            <option value="1000000-99999999">Above ₹10L</option>
          </select>
        </div>

        {/* Reset Filters */}
        <button 
          className="reset-filters-btn"
          onClick={() => {
            setSelectedCategory('All');
            setListingType('all');
            setPriceRange('all');
            setSelectedCity('all');
            setSearchQuery('');
          }}
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default SearchFilter;

