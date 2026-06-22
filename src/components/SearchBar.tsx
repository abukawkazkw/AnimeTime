import { Search, SlidersHorizontal } from 'lucide-react';

export function SearchBar() {
  return (
    <div className="search-bar-container ">
      <div className="search-bar-inner">
        {/* Mobile menu button placeholder (from mockup) */}
        <button className="mobile-menu-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" x2="20" y1="12" y2="12"/>
            <line x1="4" x2="20" y1="6" y2="6"/>
            <line x1="4" x2="20" y1="18" y2="18"/>
          </svg>
        </button>

        {/* Search Input */}
        <div className="search-input-wrapper">
          <div className="bm">
              <div className="search-icon">
                <Search size={20}  className='search-s'/>
              </div>
              <input 
                type="text" 
                placeholder="Найти аниме по названию, жанру или студии..." 
                className="search-input"
              />
          </div>
          <div className="filter-btn-wrapper">
            <button className="filter-btn">
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>
        
        {/* Extra space on desktop if needed, currently stretching search is fine */}
      </div>
    </div>
  );
}