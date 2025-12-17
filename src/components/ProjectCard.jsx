import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser, faClock, faCode, faLayerGroup,
  faHandHoldingUsd, faRocket, faUsers, faWrench,
  faThumbsUp, faComment, faEye, faFire, faBookmark
} from '@fortawesome/free-solid-svg-icons';
import { faBookmark as faBookmarkSolid } from '@fortawesome/free-solid-svg-icons'; // Assuming solid if available, else reuse
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ post, index }) => {
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Parse Metadata
  let metadata = {};
  try {
    metadata = JSON.parse(post.json_metadata);
  } catch (e) {
    console.warn('Failed to parse metadata', post.permlink);
  }

  // Extract Data
  const title = metadata.title || post.title;
  const tagline = metadata.tagline || post.title;
  const status = metadata.status || 'Idea';
  const category = metadata.category?.[0] || 'Social';
  const techStack = metadata.tech_stack || [];
  const needs = metadata.needs || [];
  const funding = metadata.funding || {};
  const created = new Date(post.created);
  const daysAgo = Math.floor((new Date() - created) / (1000 * 60 * 60 * 24));

  // Image extraction
  const thumbnail = metadata.image?.[0] || metadata.thumbnail;

  // Stats
  const upvotes = post.active_votes?.length || 0;
  const comments = post.children || 0;
  const views = Math.floor(Math.random() * 500) + 50; // Mock

  // Helpers
  const getTimeAgo = () => {
    if (daysAgo === 0) return 'Today';
    if (daysAgo === 1) return 'Yesterday';
    if (daysAgo < 7) return `${daysAgo} days ago`;
    if (daysAgo < 30) return `${Math.floor(daysAgo / 7)} weeks ago`;
    return `${Math.floor(daysAgo / 30)} months ago`;
  };

  const formatNumber = (num) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return num;
  };

  // Mock Progress Logic
  const mockProgress = Math.min(daysAgo * 5, 100);

  // Needs Config
  const NEEDS_CONFIG = {
    funding: { icon: faHandHoldingUsd, label: 'Funding', color: '#EC4899', bg: '#FDF2F8' },
    contributors: { icon: faUsers, label: 'Devs', color: '#3B82F6', bg: '#EFF6FF' },
    cofounder: { icon: faRocket, label: 'Co-founder', color: '#8B5CF6', bg: '#F5F3FF' },
    bounty: { icon: faWrench, label: 'Bounties', color: '#F59E0B', bg: '#FFFBEB' },
  };

  const handleClick = () => {
    navigate(`/post/${post.author}/${post.permlink}`, { state: { post } });
  };

  return (
    <motion.div
      className="idea-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={handleClick}
    >
      {thumbnail && (
        <div className="card-thumbnail">
          <img src={thumbnail} alt={title} onError={(e) => e.target.style.display = 'none'} />
        </div>
      )}

      <div className="card-content">
        {/* 1. Header */}
        <div className="card-header">
          <div className="title-group">
            <h3 className="card-title">{title}</h3>
            <div className="badges-row">
              <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
              {upvotes > 10 && (
                <span className="trending-badge">
                  <FontAwesomeIcon icon={faFire} /> Hot
                </span>
              )}
            </div>
          </div>
          <button
            className="bookmark-btn"
            onClick={(e) => {
              e.stopPropagation();
              setIsBookmarked(!isBookmarked);
            }}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
          >
            <FontAwesomeIcon icon={isBookmarked ? faBookmarkSolid : faBookmark} />
          </button>
        </div>

        {/* 2. Tagline */}
        <p className="card-tagline">{tagline}</p>

        {/* 3. Meta Row */}
        <div className="meta-row">
          <div
            className="author-info"
            onClick={(e) => {
              e.stopPropagation();
              // navigate(`/profile/@${post.author}`); // Profile not implemented yet
            }}
          >
            by <span className="author-name">@{post.author}</span>
          </div>
          <div className="meta-item category">
            <FontAwesomeIcon icon={faLayerGroup} /> {category}
          </div>
          <div className="meta-item time">
            <FontAwesomeIcon icon={faClock} /> {getTimeAgo()}
          </div>
        </div>

        {/* 4. Tech Stack */}
        {techStack.length > 0 && (
          <div className="tech-stack-row">
            <FontAwesomeIcon icon={faCode} style={{ opacity: 0.5, fontSize: '0.8rem' }} />
            <div className="tech-tags">
              {techStack.slice(0, 3).map(tech => (
                <span key={tech} className="tech-tag" title={tech}>
                  {tech}
                </span>
              ))}
              {techStack.length > 3 && (
                <span className="tech-tag more" title={techStack.slice(3).join(', ')}>
                  +{techStack.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        {/* 5. Funding */}
        {funding.amount ? (
          <div className="funding-section">
            <div className="progress-bar-container">
              <div
                className="progress-bar"
                style={{ width: `${mockProgress}%` }}
              ></div>
            </div>
            <div className="funding-text">
              <span className="raised-amount">
                {((funding.amount * mockProgress) / 100).toFixed(0)} {funding.currency} raised
              </span>
              <span className="progress-percent">{mockProgress}%</span>
            </div>
          </div>
        ) : null}

        {/* 6. Needs */}
        {needs.length > 0 ? (
          <div className="needs-row">
            {needs.slice(0, 3).map(needId => {
              const config = NEEDS_CONFIG[needId];
              if (!config) return null;
              return (
                <span key={needId} className="need-pill" style={{ color: config.color, background: config.bg }}>
                  <FontAwesomeIcon icon={config.icon} /> {config.label}
                </span>
              );
            })}
            {needs.length > 3 && (
              <span className="need-pill more">+{needs.length - 3} more</span>
            )}
          </div>
        ) : (
          <div className="no-needs-text">
            <FontAwesomeIcon icon={faRocket} /> All set - no help needed
          </div>
        )}
      </div>

      {/* 7. Footer */}
      <div className="card-footer">
        <div className="engagement-stats">
          <span title={`${upvotes} upvotes`} className="stat-item upvotes">
            <FontAwesomeIcon icon={faThumbsUp} /> {formatNumber(upvotes)}
          </span>
          <span title={`${comments} comments`} className="stat-item comments">
            <FontAwesomeIcon icon={faComment} /> {formatNumber(comments)}
          </span>
          <span title={`${views} views`} className="stat-item views">
            <FontAwesomeIcon icon={faEye} /> {formatNumber(views)}
          </span>
        </div>
        <button
          className="view-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
        >
          View Details →
        </button>
      </div>

      <style jsx>{`
        .idea-card {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #E5E7EB;
          display: flex;
          flex-direction: column;
          gap: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .idea-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
        }

        .card-thumbnail {
          width: 100%;
          height: 160px;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: -8px;
        }
        
        .card-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .idea-card:hover .card-thumbnail img {
          transform: scale(1.05);
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }

        /* Header */
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .title-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #111827;
          margin: 0;
          line-height: 1.3;
        }

        .badges-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-badge {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 4px;
        }
        .status-badge.idea { background: #DBEAFE; color: #1E40AF; }
        .status-badge.mvp { background: #FCE7F3; color: #BE185D; }
        .status-badge.live { background: #D1FAE5; color: #047857; }

        .trending-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 4px;
          background: #FEF3C7;
          color: #D97706;
          border: 1px solid #FDE68A;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .bookmark-btn {
          background: none;
          border: none;
          font-size: 1.1rem;
          color: #D1D5DB; /* light gray */
          cursor: pointer;
          transition: color 0.2s;
          padding: 0;
        }
        .bookmark-btn:hover {
          color: #F59E0B;
        }

        .card-tagline {
          font-size: 0.95rem;
          color: #4B5563;
          margin: 0;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Meta */
        .meta-row {
          display: flex;
          gap: 12px;
          font-size: 0.8rem;
          color: #6B7280;
          align-items: center;
          flex-wrap: wrap;
        }

        .author-info {
           cursor: pointer;
        }
        .author-name {
          font-weight: 600;
          color: #374151;
          transition: color 0.2s;
        }
        .author-info:hover .author-name {
          color: #3B82F6;
          text-decoration: underline;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .meta-item.category { color: #EC4899; font-weight: 600; }

        /* Tech Stack */
        .tech-stack-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .tech-tags {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .tech-tag {
          font-size: 0.7rem;
          padding: 2px 8px;
          background: #F3F4F6;
          color: #4B5563;
          border-radius: 4px;
          font-weight: 500;
        }
        .tech-tag.more {
          background: #E5E7EB;
          cursor: help;
        }

        /* Funding */
        .funding-section {
          background: #F9FAFB;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #F3F4F6;
        }
        .progress-bar-container {
          height: 6px;
          background: #E5E7EB;
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 6px;
        }
        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #EC4899, #F472B6);
          border-radius: 3px;
        }
        .funding-text {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          align-items: center;
        }
        .raised-amount {
          font-weight: 700;
          color: #BE185D;
        }
        .progress-percent {
          font-weight: 600;
          color: #6B7280;
        }

        /* Needs */
        .needs-row {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .need-pill {
          font-size: 0.7rem;
          padding: 2px 8px;
          border-radius: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .no-needs-text {
          font-size: 0.8rem;
          color: #9CA3AF;
          font-style: italic;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Footer */
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid #F3F4F6;
        }

        .engagement-stats {
          display: flex;
          gap: 16px;
          font-size: 0.85rem;
          color: #9CA3AF;
        }
        .stat-item {
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }
        .stat-item.upvotes:hover { color: #3B82F6; }
        .stat-item.comments:hover { color: #10B981; }
        .stat-item.views:hover { color: #6B7280; }

        .view-btn {
          font-size: 0.85rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #3B82F6, #2563EB);
          border: none;
          border-radius: 8px;
          padding: 8px 16px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .view-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
      `}</style>
    </motion.div>
  );
};

export default ProjectCard;
