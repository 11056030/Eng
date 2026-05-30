import React from 'react';
import { Search } from 'lucide-react';
import './TopBar.css';

export default function TopBar({ title, onSearchClick }) {
  return (
    <header className="top-bar glass">
      <div className="top-bar-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '-4px' }}>
          <img src="/lexibite-logo.png" alt="Lexibite Logo" style={{ height: '32px', width: 'auto', objectFit: 'contain', objectPosition: 'left' }} />
          {title !== 'TAIWAN' && <h1 className="h3 font-serif tracking-wide m-0" style={{ margin: 0 }}>{title}</h1>}
        </div>
        {onSearchClick && (
          <button className="icon-button-light" onClick={onSearchClick} aria-label="Search">
            <Search size={22} color="var(--text-primary)" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </header>
  );
}
