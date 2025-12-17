import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faSearch, faPlus, faFire, faClock, faMoneyBillWave, faEye,
  faFilter, faTimes, faStar, faSync, faArrowUp
} from '@fortawesome/free-solid-svg-icons';
import ProjectCard from './components/ProjectCard';
import SkeletonCard from './components/SkeletonCard';
import './HomePage.css';

// Filter Constants
const STATUS_FILTERS = ['All', 'Idea', 'MVP', 'Live'];
const CATEGORY_FILTERS = ['All', 'DeFi', 'Social', 'Game', 'Tool', 'Infra'];
const NEEDS_FILTERS = ['All', 'Funding', 'Contributors', 'Bounties'];
const SORT_OPTIONS = [
  { id: 'trending', label: 'Trending', icon: faFire },
  { id: 'newest', label: 'Newest', icon: faClock },
  { id: 'funded', label: 'Most Funded', icon: faMoneyBillWave },
];

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [needsFilter, setNeedsFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');

  // New State for UI Polish
  const [lastUpdated, setLastUpdated] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        document.querySelector('.search-input')?.focus();
      }
      if (e.key === 'Escape') {
        setSearchQuery('');
        document.querySelector('.search-input')?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Scroll to Top Listener
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter & Sort Logic
  useEffect(() => {
    let result = [...posts];

    // 1. Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)
      );
    }

    // 2. Filters
    if (statusFilter !== 'All') {
      result = result.filter(p => {
        try { return JSON.parse(p.json_metadata).status === statusFilter; }
        catch { return false; }
      });
    }
    if (categoryFilter !== 'All') {
      result = result.filter(p => {
        try {
          const cats = JSON.parse(p.json_metadata).category || [];
          return cats.includes(categoryFilter);
        } catch { return false; }
      });
    }
    if (needsFilter !== 'All') {
      const needMap = { 'Funding': 'funding', 'Contributors': 'contributors', 'Bounties': 'bounty' };
      const targetNeed = needMap[needsFilter];
      result = result.filter(p => {
        try {
          const needs = JSON.parse(p.json_metadata).needs || [];
          return needs.includes(targetNeed);
        } catch { return false; }
      });
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.created) - new Date(a.created);
      if (sortBy === 'trending') return (b.active_votes?.length || 0) - (a.active_votes?.length || 0);
      if (sortBy === 'funded') {
        // Mock sort for funded since we don't have real raised amounts, defaulting to goal amount logic or metadata check
        const goalA = parseFloat(JSON.parse(a.json_metadata).funding?.amount || 0);
        const goalB = parseFloat(JSON.parse(b.json_metadata).funding?.amount || 0);
        return goalB - goalA;
      }
      return 0;
    });

    setFilteredPosts(result);
  }, [posts, statusFilter, categoryFilter, needsFilter, sortBy, searchQuery]);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://api.deathwing.me', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'bridge.get_ranked_posts',
          params: { sort: 'created', tag: 'indiehive40', observer: 'hive.blog' },
          id: 1,
        }),
      });

      const data = await response.json();
      const rawPosts = data.result || [];

      console.log('Raw posts:', rawPosts);
      console.log('Number of posts:', rawPosts.length);

      // Remove strict filter, trust the tag
      setPosts(rawPosts);
      setLastUpdated(new Date());

    } catch (error) {
      console.error('Error fetching:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const activeFilterCount =
    (statusFilter !== 'All' ? 1 : 0) +
    (categoryFilter !== 'All' ? 1 : 0) +
    (needsFilter !== 'All' ? 1 : 0);

  const clearAllFilters = () => {
    setStatusFilter('All');
    setCategoryFilter('All');
    setNeedsFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="dashboard-page">

      {/* 1. TOP BAR (Sticky) */}
      <header className="dash-header sticky">
        <div className="header-left">
          <h1 className="header-title">🧠 Explore Ideas</h1>
          <span className="header-subtitle">Real projects building on Hive</span>
        </div>
        <div className="header-actions">
          {lastUpdated && (
            <span className="last-updated">Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          )}
          <button onClick={fetchProjects} className="refresh-btn" disabled={isLoading} title="Refresh Ideas">
            <FontAwesomeIcon icon={faSync} spin={isLoading} />
          </button>

          <div className="search-wrapper">
            <FontAwesomeIcon icon={faSearch} className="search-icon" />
            <input
              type="text"
              placeholder="Search ideas... (Press /)"
              className="search-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <motion.button
            className="post-idea-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/publish')}
          >
            <FontAwesomeIcon icon={faPlus} /> Post Idea
          </motion.button>
        </div>
      </header>

      {/* 2. FILTER ROW */}
      <div className="filter-row">
        <div className="filter-group">
          {activeFilterCount > 0 && (
            <button className="clear-filters-btn" onClick={clearAllFilters}>
              <FontAwesomeIcon icon={faTimes} /> Clear {activeFilterCount}
            </button>
          )}
          <span className="filter-label">Status:</span>
          {STATUS_FILTERS.map(f => (
            <button
              key={f}
              className={`filter-chip ${statusFilter === f ? 'active' : ''}`}
              onClick={() => setStatusFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="filter-divider"></div>

        <div className="filter-group">
          <span className="filter-label">Category:</span>
          {CATEGORY_FILTERS.map(f => (
            <button
              key={f}
              className={`filter-chip ${categoryFilter === f ? 'active' : ''}`}
              onClick={() => setCategoryFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="filter-spacer"></div>

        <div className="sort-group">
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.id}
              className={`sort-btn ${sortBy === opt.id ? 'active' : ''}`}
              onClick={() => setSortBy(opt.id)}
              title={opt.label}
            >
              <FontAwesomeIcon icon={opt.icon} /> {opt.label}
            </button>
          ))}
        </div>
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              className="scroll-to-top"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <FontAwesomeIcon icon={faArrowUp} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* 3. MAIN DASHBOARD CONTENT */}
      <div className="dashboard-layout">

        {/* IDEAS FEED */}
        <main className="feed-column">

          <div className="results-header">
            <span className="results-count">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'project' : 'projects'} found
            </span>
          </div>

          {isLoading ? (
            <div className="cards-grid">
              {[1, 2, 3, 4].map(n => <SkeletonCard key={n} />)}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="cards-grid">
              <AnimatePresence>
                {filteredPosts.map((post, index) => (
                  <ProjectCard key={post.permlink} post={post} index={index} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                {searchQuery ? '🔍' : needsFilter !== 'All' ? '🎯' : '👀'}
              </div>
              <h3>
                {searchQuery
                  ? `No results for "${searchQuery}"`
                  : needsFilter !== 'All'
                    ? `No projects need ${needsFilter.toLowerCase()} right now`
                    : 'No ideas here yet'}
              </h3>
              <p>
                {searchQuery
                  ? 'Try different keywords or clear filters'
                  : 'Be the first to post your project'}
              </p>
              {searchQuery ? (
                <button onClick={() => setSearchQuery('')} className="secondary-button">
                  Clear Search
                </button>
              ) : (
                <button className="primary-button" onClick={() => navigate('/publish')}>
                  Post First Idea
                </button>
              )}
            </div>
          )}
        </main>

        {/* 4. SIDEBAR (Desktop) */}
        <aside className="sidebar-column">
          <div className="sidebar-card featured">
            <div className="sidebar-header">
              <h3><FontAwesomeIcon icon={faStar} style={{ color: '#F59E0B' }} /> Featured</h3>
            </div>
            <p className="sidebar-text">Curated top projects this week.</p>
            {/* Mock Featured List */}
            <div className="mini-list">
              {filteredPosts.slice(0, 3).map(p => (
                <div key={p.permlink} className="mini-item" onClick={() => navigate(`/post/${p.author}/${p.permlink}`)}>
                  <div className="mini-title">{p.title}</div>
                  <div className="mini-stat">by @{p.author}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Quick Filters</h3>
            <div className="quick-links">
              <button onClick={() => { setNeedsFilter('Funding'); setStatusFilter('All'); }}>💰 Needs Funding</button>
              <button onClick={() => { setNeedsFilter('Contributors'); setStatusFilter('All'); }}>👨‍💻 Needs Devs</button>
              <button onClick={() => { setStatusFilter('Idea'); setNeedsFilter('All'); }}>💡 Just Ideas</button>
            </div>
          </div>
        </aside>

      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            className="scroll-to-top"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <FontAwesomeIcon icon={faArrowUp} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomePage;