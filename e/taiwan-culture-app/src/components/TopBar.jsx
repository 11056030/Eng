import React from 'react';
import { Search } from 'lucide-react';
import './TopBar.css';

export default function TopBar({ title, onSearchClick }) {
  return (
    <header className="top-bar glass">
      <div className="top-bar-content">
        <h1 className="h3 font-serif tracking-wide">{title || 'Taiwan Culture'}</h1>
        <button className="icon-button-light" onClick={onSearchClick} aria-label="Search">
          <Search size={22} color="var(--text-primary)" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
