import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars, faTimes, faUser, faSignOutAlt, faSearch, faBell,
  faChevronDown, faCog, faMoon, faSun, faPlus
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import './Navigation.css';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [hasNotifications] = useState(true); // Mock
  const [isDark, setIsDark] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const userMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Scroll Progress & Scrolled State
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation Progress Mock
  useEffect(() => {
    setIsNavigating(true);
    const timer = setTimeout(() => setIsNavigating(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path === '/home') return 'Explore';
    if (path === '/publish') return 'New Project';
    if (path.startsWith('/post/')) return 'Project Details';
    return '';
  };

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      {/* 7. Nav Progress */}
      {isNavigating && (
        <motion.div
          className="nav-progress"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.5 }}
        />
      )}

      <div className="nav-content">
        <div className="nav-left">
          <Link to="/home" className="nav-logo">
            <motion.span
              className="gradient-text"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              IndieHive
            </motion.span>
          </Link>

          {/* 5. Breadcrumb */}
          {isScrolled && (
            <motion.span
              className="breadcrumb"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              / {getBreadcrumb()}
            </motion.span>
          )}
        </div>

        <div className="nav-links">
          {[
            { path: '/home', label: 'Home' },
            { path: '/publish', label: 'Publish' }
          ].map((link) => (
            <Link key={link.path} to={link.path} className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}>
              {link.label}
              {location.pathname === link.path && (
                <motion.div
                  className="active-indicator"
                  layoutId="activeIndicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          {/* 1. Search */}
          <div className="nav-search">
            <button
              className="nav-icon-btn"
              onClick={() => setShowSearch(!showSearch)}
              title="Search"
            >
              <FontAwesomeIcon icon={faSearch} />
            </button>
            <AnimatePresence>
              {showSearch && (
                <motion.div
                  className="search-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 6. Theme Toggle */}
          <button
            className="nav-icon-btn theme-toggle"
            onClick={() => setIsDark(!isDark)}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
          </button>

          {/* 2. Notifications */}
          <button className="nav-icon-btn" title="Notifications">
            <FontAwesomeIcon icon={faBell} />
            {hasNotifications && <span className="notification-dot"></span>}
          </button>

          {user ? (
            /* 3. User Menu */
            <div className="user-menu" ref={userMenuRef}>
              <button
                className="user-menu-trigger"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                {/* <span className="username">@{user.name}</span> */}
                <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" size="sm" />
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    className="user-dropdown"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <div className="dropdown-header">
                      <span className="dropdown-user">@{user.name}</span>
                    </div>
                    {/* <Link to={`/profile/@${user.name}`} className="dropdown-item">
                      <FontAwesomeIcon icon={faUser} /> Profile
                    </Link> */}
                    <Link to="/settings" className="dropdown-item">
                      <FontAwesomeIcon icon={faCog} /> Settings
                    </Link>
                    <div className="dropdown-divider"></div>
                    <button onClick={logout} className="dropdown-item danger">
                      <FontAwesomeIcon icon={faSignOutAlt} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login">
              <motion.button
                className="nav-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </Link>
          )}

          <button className="mobile-menu-button" onClick={toggleMobileMenu}>
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} size="lg" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mobile-menu-header">
              <h3>Menu</h3>
            </div>

            <div className="mobile-menu-section">
              <span className="mobile-section-title">Navigation</span>
              <Link to="/home" className="mobile-link" onClick={toggleMobileMenu}>Home</Link>
              <Link to="/publish" className="mobile-link" onClick={toggleMobileMenu}>Publish</Link>
            </div>

            {user && (
              <div className="mobile-menu-section">
                <span className="mobile-section-title">Account</span>
                <Link to="/settings" className="mobile-link" onClick={toggleMobileMenu}>Settings</Link>
                <button className="mobile-link danger" onClick={() => { logout(); toggleMobileMenu(); }}>
                  Logout
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. Scroll Progress */}
      <motion.div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 9. Quick Actions (Desktop Sticky) */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div
            className="quick-actions"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <button className="quick-action" title="New Project" onClick={() => navigate('/publish')}>
              <FontAwesomeIcon icon={faPlus} />
            </button>
            <button className="quick-action" title="Search" onClick={() => setShowSearch(!showSearch)}>
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation; 