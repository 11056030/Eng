import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, BookOpen, Heart } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav() {
  const location = useLocation();
  
  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bottom-nav glass">
      <ul className="nav-items">
        <li>
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <Home size={22} strokeWidth={isActive('/') ? 2 : 1.5} />
            <span className="nav-label">Home</span>
          </Link>
        </li>
        <li>
          <Link to="/map" className={`nav-link ${isActive('/map') ? 'active' : ''}`}>
            <Compass size={22} strokeWidth={isActive('/map') ? 2 : 1.5} />
            <span className="nav-label">Map</span>
          </Link>
        </li>
        <li>
          <Link to="/learning" className={`nav-link ${isActive('/learning') ? 'active' : ''}`}>
            <BookOpen size={22} strokeWidth={isActive('/learning') ? 2 : 1.5} />
            <span className="nav-label">Learn</span>
          </Link>
        </li>
        <li>
          <Link to="/favorites" className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}>
            <Heart size={22} strokeWidth={isActive('/favorites') ? 2 : 1.5} />
            <span className="nav-label">Saved</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
