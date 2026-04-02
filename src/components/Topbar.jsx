import React from "react";

function TopBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="topbar">
      <div className="logo">
        <span>Contacts</span>
      </div>

      <div className="search-wrap">
        <input 
          className="search-input" 
          placeholder="Search" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="topbar-actions">
        <button className="icon-btn">⚙️</button>
        <button className="avatar-btn">H K</button>
      </div>
    </div>
  );
}

export default TopBar;