import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

interface NavItem {
  label: string;
  labelEn: string;
  path: string;
}

const navItems: NavItem[] = [
  { label: '特賣', labelEn: 'SALE', path: '/sale' },
  { label: '新品', labelEn: 'New', path: '/new' },
  { label: '寶石', labelEn: 'Gems', path: '/' },
  { label: '鑽石', labelEn: 'Diamonds', path: '/diamonds' },
  { label: '訂婚戒指', labelEn: 'Engagement', path: '/engagement' },
];

const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="navigation">
      <div className="nav-container">
        <Link to="/" className="logo">
          <span className="logo-text">DAYTECH</span>
          <span className="logo-subtitle">GEMS</span>
        </Link>

        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="nav-label-en">{item.labelEn}</span>
                  <span className="nav-label-zh">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button className="nav-icon-btn" aria-label="搜尋">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="nav-icon-btn" aria-label="購物車">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="cart-badge">2</span>
          </button>
          <button
            className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="選單"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
