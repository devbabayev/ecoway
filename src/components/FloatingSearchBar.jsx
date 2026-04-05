import React, { useState, useEffect } from 'react';
import { Search, X, MapPin, Clock, Navigation, Bot } from 'lucide-react';
import './FloatingSearchBar.css';

const FloatingSearchBar = ({ setDestination, toggleChatbot }) => {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [recentSearches, setRecentSearches] = useState([]);
  const [favorites] = useState([
    { label: 'Home, Nizami St. 22', lat: 40.3752, lon: 49.8551, name: 'Home' },
    { label: 'Work, Port Baku Towers', lat: 40.3783, lon: 49.8661, name: 'Work' }
  ]);

  useEffect(() => {
    if (isSearchActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto'; 
    }
  }, [isSearchActive]);

  // Load recents from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('wazeCloneRecents');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error("Local Storage parse error", e);
      }
    }
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.length > 2) {
        setIsSearching(true);
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=6`)
          .then(res => res.json())
          .then(data => {
            setResults(data);
            setIsSearching(false);
          })
          .catch(err => {
            console.error(err);
            setIsSearching(false);
          });
      } else {
        setResults([]);
      }
    }, 600);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const saveRecentSearch = (resultObj) => {
    const newRecent = {
      lat: parseFloat(resultObj.lat),
      lon: parseFloat(resultObj.lon),
      label: resultObj.display_name,
      name: resultObj.name || resultObj.display_name.split(',')[0]
    };
    
    // Check if duplicate, remove it so it can be pushed to top
    const filtered = recentSearches.filter(r => r.label !== newRecent.label);
    const updated = [newRecent, ...filtered].slice(0, 5); // Keep max 5
    
    setRecentSearches(updated);
    localStorage.setItem('wazeCloneRecents', JSON.stringify(updated));
  };

  const handleSelectResult = (result) => {
    saveRecentSearch(result);
    setDestination({
      lat: parseFloat(result.lat),
      lon: parseFloat(result.lon),
      label: result.display_name
    });
    setIsSearchActive(false);
    setQuery('');
  };

  const handleSelectItem = (item) => {
    // Handling click on a pre-saved Recent or Favorite
    setDestination({
      lat: item.lat,
      lon: item.lon,
      label: item.label
    });
    setIsSearchActive(false);
    setQuery('');
  };

  return (
    <>
      <div className="search-bar-container animate-fade-in">
        <div className="glass-panel search-panel" style={{ display: 'flex', alignItems: 'center' }}>
          <div 
            className="search-input-wrapper cursor-pointer" 
            onClick={() => setIsSearchActive(true)}
            style={{ flex: 1, paddingLeft: '20px', display: 'flex', alignItems: 'center' }}
          >
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Where to?" 
              className="search-input"
              readOnly
              style={{ width: '100%' }}
            />
          </div>
          <button 
            className="icon-button bot-pulse" 
            onClick={toggleChatbot} 
            style={{ color: '#a855f7', padding: '0 16px', display: 'flex', alignItems: 'center', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <Bot size={22} />
          </button>
        </div>
      </div>

      <div className={`search-overlay ${isSearchActive ? 'active' : ''}`}>
        <div className="overlay-header">
          <button className="icon-button close-btn" onClick={() => setIsSearchActive(false)}>
            <X size={24} />
          </button>
          <div className="overlay-input-wrapper">
            <input 
              type="text" 
              placeholder="Search destination..." 
              className="overlay-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus={isSearchActive}
            />
          </div>
        </div>
        
        <div className="overlay-content">
          {query.length > 2 ? (
            <div className="search-section">
              <h3>{isSearching ? 'Searching...' : 'Search Results'}</h3>
              {results.map((result, idx) => (
                <div key={idx} className="search-item" onClick={() => handleSelectResult(result)}>
                  <div className="item-icon-bg"><Navigation size={16} className="item-icon" /></div>
                  <div className="item-text">
                    <span className="item-title">{result.name || result.display_name.split(',')[0]}</span>
                    <span className="item-subtitle">{result.display_name}</span>
                  </div>
                </div>
              ))}
              {!isSearching && results.length === 0 && (
                <div className="search-item">
                  <span className="item-subtitle text-secondary">No results found for "{query}". Try something else!</span>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="search-section">
                <h3>Recent Searches</h3>
                {recentSearches.length > 0 ? (
                  recentSearches.map((recent, idx) => (
                    <div key={idx} className="search-item" onClick={() => handleSelectItem(recent)}>
                      <div className="item-icon-bg"><Clock size={16} className="item-icon" /></div>
                      <div className="item-text">
                        <span className="item-title">{recent.name}</span>
                        <span className="item-subtitle">{recent.label}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="search-item">
                    <span className="item-subtitle text-secondary">Your recent searches will appear here.</span>
                  </div>
                )}
              </div>
              
              <div className="search-section">
                <h3>Favorites</h3>
                {favorites.map((fav, idx) => (
                  <div key={idx} className="search-item" onClick={() => handleSelectItem(fav)}>
                    <div className="item-icon-bg fav-bg"><MapPin size={16} className="item-icon" /></div>
                    <div className="item-text">
                      <span className="item-title">{fav.name}</span>
                      <span className="item-subtitle">{fav.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default FloatingSearchBar;
