import React, { useState } from 'react';
import { Search as SearchIcon, MapPin, ChevronDown } from 'lucide-react';
import './Search.css';

export default function Search() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('Bhubaneswar');
  const [category, setCategory] = useState('All Categories');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', { keyword, location, category });
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-input-group">
        <SearchIcon className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Job title, keywords or company" 
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="divider-line"></div>

      <div className="search-input-group">
        <MapPin className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Location" 
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="divider-line"></div>

      <div className="search-input-group dropdown-group">
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          className="search-select"
        >
          <option value="All Categories">All Categories</option>
          <option value="Development">Development</option>
          <option value="Design">Design</option>
          <option value="Marketing">Marketing</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Business">Business</option>
        </select>
        <ChevronDown className="dropdown-arrow" size={16} />
      </div>

      <button type="submit" className="btn-search">
        Search Jobs
      </button>
    </form>
  );
}
