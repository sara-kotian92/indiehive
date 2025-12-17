import React, { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { KeychainSDK } from 'keychain-sdk';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faThumbsUp, faComment, faShareAlt, faRocket, faCode,
  faLayerGroup, faMoneyBillWave, faUsers, faCheckCircle,
  faExclamationCircle, faExternalLinkAlt, faClock
} from '@fortawesome/free-solid-svg-icons';
import ReactMarkdown from 'react-markdown';
import './PostPage.css';

const PostPage = () => {
  const { author, permlink } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [post, setPost] = useState(location.state?.post || null);
  const [isLoading, setIsLoading] = useState(!location.state?.post);
  const [isVoting, setIsVoting] = useState(false);
  const [activeTab, setActiveTab] = useState('story'); // story, comments, bounties, updates
  const [raisedAmount, setRaisedAmount] = useState(0);
  const [donationAmount, setDonationAmount] = useState('10');
  const [isDonating, setIsDonating] = useState(false);

  // Comments State
  const [comments, setComments] = useState([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isPostingComment, setIsPostingComment] = useState(false);

  const username = localStorage.getItem('username');

  useEffect(() => {
    if (!post && author && permlink) {
      fetchPost();
    }
  }, [author, permlink]);

  // Fetch Funding Logic
  useEffect(() => {
    if (post) {
      fetchFunding();
      fetchComments();
    }
  }, [post]);

  // Fetch Comments
  const fetchComments = async () => {
    if (!post) return;
    setIsLoadingComments(true);
    try {
      const response = await fetch('https://api.deathwing.me', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'condenser_api.get_content_replies',
          params: [post.author, post.permlink],
          id: 1,
        }),
      });
      const data = await response.json();
      setComments(data.result || []);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoadingComments(false);
    }
  };

  // Post Comment
  const handlePostComment = async () => {
    if (!username) {
      alert('Please login to comment!');
      return;
    }
    if (!newComment.trim()) {
      alert('Please enter a comment');
      return;
    }

    setIsPostingComment(true);
    const commentPermlink = `re-${post.permlink}-${Date.now()}`;

    const operation = [
      'comment',
      {
        parent_author: post.author,
        parent_permlink: post.permlink,
        author: username,
        permlink: commentPermlink,
        title: '',
        body: newComment,
        json_metadata: JSON.stringify({ app: 'indiehive', tags: ['indiehive40'] })
      }
    ];

    try {
      window.hive_keychain.requestBroadcast(
        username,
        [operation],
        'posting',
        (response) => {
          setIsPostingComment(false);
          if (response.success) {
            alert('Comment posted! 💬');
            setNewComment('');
            // Refresh comments
            setTimeout(() => fetchComments(), 2000);
          } else {
            alert('Failed to post comment.');
          }
        }
      );
    } catch (error) {
      console.error('Comment error:', error);
      setIsPostingComment(false);
    }
  };

  const fetchFunding = async () => {
    try {
      // Fetch account history (limit 1000 for MVP)
      const response = await fetch('https://api.deathwing.me', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'condenser_api.get_account_history',
          params: [post.author, -1, 1000],
          id: 1,
        }),
      });
      const data = await response.json();
      const history = data.result || [];

      // Filter for transfers to this project
      const expectedMemo = `project-funding:${post.permlink}`;
      let total = 0;

      history.forEach(item => {
        const op = item[1].op;
        // op[0] is type, op[1] is data
        if (op[0] === 'transfer') {
          const { to, amount, memo } = op[1];
          if (to === post.author && memo === expectedMemo) {
            // amount string is like "10.000 HBD"
            total += parseFloat(amount.split(' ')[0]);
          }
        }
      });
      console.log('Total Raised:', total);
      setRaisedAmount(total);

    } catch (error) {
      console.error('Error fetching funding:', error);
    }
  };

  const fetchPost = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://api.deathwing.me', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'condenser_api.get_content',
          params: [author, permlink],
          id: 1,
        }),
      });
      const data = await response.json();
      if (data.result) {
        setPost(data.result);
      }
    } catch (error) {
      console.error('Failed to fetch post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpvote = async () => {
    if (!username) {
      alert('Please login to vote!');
      return;
    }
    setIsVoting(true);
    try {
      const keychain = new KeychainSDK(window);
      const vote = await keychain.vote({
        username: username,
        permlink: post.permlink,
        author: post.author,
        weight: 10000,
      });
      if (vote.success) {
        alert('Upvoted successfully! 🚀');
      }
    } catch (error) {
      console.error('Vote failed:', error);
      alert('Vote failed. Do you have Keychain installed?');
    } finally {
      setIsVoting(false);
    }
  };

  const handleDonate = async () => {
    if (!username) {
      alert('Please login to donate!');
      return;
    }
    if (!donationAmount || parseFloat(donationAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setIsDonating(true);
    try {
      const memo = `project-funding:${post.permlink}`;
      // Using generic window.hive_keychain because SDK might need simpler call for transfer
      window.hive_keychain.requestTransfer(
        username,
        post.author,
        parseFloat(donationAmount).toFixed(3),
        memo,
        'HBD',
        (response) => {
          setIsDonating(false);
          if (response.success) {
            alert('Thank you for your donation/funding! 💰');
            // Optimistic update
            setRaisedAmount(prev => prev + parseFloat(donationAmount));
          } else {
            alert('Donation cancelled or failed.');
          }
        }
      );
    } catch (error) {
      console.error('Donation error:', error);
      setIsDonating(false);
    }
  };

  if (isLoading) return <div className="loading-screen">Loading Project...</div>;
  if (!post) return <div className="error-screen">Project not found.</div>;

  // --- Data Parsing ---
  let meta = {};
  try {
    meta = JSON.parse(post.json_metadata);
  } catch (e) {
    console.warn('Metadata parse error', e);
  }

  const {
    title = post.title,
    tagline = 'Building the future on Hive.',
    status = 'Idea',
    category = [],
    tech_stack = [],
    demo_video,
    pitch = { problem: [], solution: [] },
    funding = {},
    bounties = [],
    needs = []
  } = meta;

  const createdDate = new Date(post.created).toLocaleDateString();
  const fundingGoal = parseFloat(funding.amount || 0);
  const percentRaised = fundingGoal > 0 ? Math.min((raisedAmount / fundingGoal) * 100, 100) : 0;

  // Video embed helper
  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const id = url.split('v=')[1] || url.split('/').pop();
      return `https://www.youtube.com/embed/${id}`;
    }
    return null; // For MVP only supporting YT
  };
  const videoUrl = getEmbedUrl(demo_video);

  return (
    <div className="project-page">

      {/* 1. HERO SECTION */}
      <header className="project-hero">
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <div className="hero-badges">
            <span className={`status-pill ${status.toLowerCase()}`}>{status}</span>
            <span className="category-pill"><FontAwesomeIcon icon={faLayerGroup} /> {category[0] || 'Project'}</span>
          </div>
          <h1 className="project-title">{title}</h1>
          <p className="project-tagline">{tagline}</p>

          <div className="hero-meta">
            <div className="author-block">
              <div className="avatar">{post.author[0].toUpperCase()}</div>
              <span>Created by <strong>@{post.author}</strong></span>
            </div>
            <div className="date-block">
              <FontAwesomeIcon icon={faClock} /> Launched {createdDate}
            </div>
          </div>
        </div>
      </header>

      <div className="project-layout">

        {/* 2. MAIN CONTENT */}
        <main className="project-main">

          {/* Demo Video */}
          {videoUrl && (
            <div className="media-section">
              <iframe
                src={videoUrl}
                title="Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="content-tabs">
            <button className={activeTab === 'story' ? 'active' : ''} onClick={() => setActiveTab('story')}>The Story</button>
            <button className={activeTab === 'comments' ? 'active' : ''} onClick={() => setActiveTab('comments')}>Comments ({comments.length})</button>
            <button className={activeTab === 'bounties' ? 'active' : ''} onClick={() => setActiveTab('bounties')}>Bounties ({bounties.length})</button>
            <button className={activeTab === 'updates' ? 'active' : ''} onClick={() => setActiveTab('updates')}>Updates</button>
          </div>

          {activeTab === 'story' && (
            <div className="tab-content story-tab">
              {/* Pitch Cards */}
              {(pitch.problem?.length > 0 || pitch.solution?.length > 0) && (
                <div className="pitch-grid">
                  <div className="pitch-card problem">
                    <h3><FontAwesomeIcon icon={faExclamationCircle} /> The Problem</h3>
                    <ul>{pitch.problem?.map((p, i) => <li key={i}>{p}</li>)}</ul>
                  </div>
                  <div className="pitch-card solution">
                    <h3><FontAwesomeIcon icon={faCheckCircle} /> The Solution</h3>
                    <ul>{pitch.solution?.map((p, i) => <li key={i}>{p}</li>)}</ul>
                  </div>
                </div>
              )}

              {/* Deep Dive */}
              <div className="markdown-body">
                <h3>Deep Dive</h3>
                <ReactMarkdown>{meta.description || post.body}</ReactMarkdown>
                {meta.why_hive && (
                  <div className="why-hive-box">
                    <h4>Why Hive?</h4>
                    <p>{meta.why_hive}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bounties' && (
            <div className="tab-content bounties-tab">
              {bounties.length === 0 ? (
                <div className="empty-tab">No open bounties yet.</div>
              ) : (
                <div className="bounty-list">
                  {bounties.map((b, i) => (
                    <div key={i} className="bounty-item">
                      <div className="bounty-header">
                        <h4>{b.title}</h4>
                        <span className="reward-badge">{b.reward}</span>
                      </div>
                      <div className="bounty-footer">
                        <span>Due: {b.deadline}</span>
                        <button className="apply-btn">Apply Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* COMMENTS TAB */}
          {activeTab === 'comments' && (
            <div className="tab-content comments-tab">
              {/* Comment Input */}
              {username ? (
                <div className="comment-form">
                  <div className="comment-input-wrapper">
                    <div className="comment-avatar">{username[0].toUpperCase()}</div>
                    <textarea
                      placeholder="Share your thoughts on this project..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="comment-input"
                      rows={3}
                    />
                  </div>
                  <button
                    className="post-comment-btn"
                    onClick={handlePostComment}
                    disabled={isPostingComment || !newComment.trim()}
                  >
                    {isPostingComment ? 'Posting...' : 'Post Comment'}
                  </button>
                </div>
              ) : (
                <div className="login-prompt">
                  <FontAwesomeIcon icon={faComment} />
                  <p>Login to join the conversation</p>
                </div>
              )}

              {/* Comments List */}
              {isLoadingComments ? (
                <div className="comments-loading">Loading comments...</div>
              ) : comments.length === 0 ? (
                <div className="empty-tab">No comments yet. Be the first to share your thoughts!</div>
              ) : (
                <div className="comments-list">
                  {comments.map((comment, index) => (
                    <div key={comment.permlink || index} className="comment-item">
                      <div className="comment-header">
                        <div className="comment-avatar small">{comment.author[0].toUpperCase()}</div>
                        <div className="comment-meta">
                          <span className="comment-author">@{comment.author}</span>
                          <span className="comment-date">
                            {new Date(comment.created).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="comment-body">
                        <ReactMarkdown>{comment.body}</ReactMarkdown>
                      </div>
                      <div className="comment-actions">
                        <span className="comment-votes">
                          <FontAwesomeIcon icon={faThumbsUp} /> {comment.active_votes?.length || 0}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'updates' && (
            <div className="tab-content">
              <div className="empty-tab">No updates published yet.</div>
            </div>
          )}

        </main>

        {/* 3. SIDEBAR */}
        <aside className="project-sidebar">

          {/* Actions Card */}
          <div className="sidebar-card actions-card">
            <div className="funding-progress">
              <div className="fund-labels">
                <span>Raised: ${raisedAmount.toFixed(0)}</span>
                <span>Goal: ${funding.amount || '0'}</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${percentRaised}%` }}></div>
              </div>
              <div className="fund-sub" style={{ marginTop: 5, fontSize: '0.8rem', color: '#6B7280' }}>
                {percentRaised.toFixed(1)}% Funded
              </div>
            </div>

            {/* Donation Input - Always visible */}
            <div className="donation-box">

              <div className="preset-row">
                {[5, 10, 25, 50, 100].map(amount => (
                  <button
                    key={amount}
                    className={`preset-btn ${donationAmount === amount.toString() ? 'active' : ''}`}
                    onClick={() => setDonationAmount(amount.toString())}
                  >
                    {amount}
                  </button>
                ))}
              </div>

              <div className="input-group-row">
                <span className="currency-prefix">HBD</span>
                <input
                  type="number"
                  value={donationAmount}
                  onChange={e => setDonationAmount(e.target.value)}
                  className="donate-input"
                />
              </div>
              <button className="donate-btn" onClick={handleDonate} disabled={isDonating}>
                <FontAwesomeIcon icon={faMoneyBillWave} /> {isDonating ? 'Processing...' : 'Back this Project'}
              </button>
            </div>


            <hr className="sidebar-divider" style={{ margin: '20px 0', border: '0', borderTop: '1px solid #E5E7EB' }} />

            <button className="primary-action-btn outline" onClick={handleUpvote} disabled={isVoting}>
              <FontAwesomeIcon icon={faThumbsUp} /> {isVoting ? 'Voting...' : 'Upvote Project'}
            </button>

            <div className="secondary-actions">
              <button className="sec-btn"><FontAwesomeIcon icon={faComment} /></button>
              <button className="sec-btn"><FontAwesomeIcon icon={faShareAlt} /></button>
              <button className="sec-btn"><FontAwesomeIcon icon={faExternalLinkAlt} /></button>
            </div>

            {needs.length > 0 && (
              <div className="needs-section">
                <h4>Looking For:</h4>
                <div className="needs-tags">
                  {needs.map(n => <span key={n} className="need-tag">{n}</span>)}
                </div>
              </div>
            )}
          </div>

          {/* Tech Stack */}
          <div className="sidebar-card">
            <h3><FontAwesomeIcon icon={faCode} /> Tech Stack</h3>
            <div className="tech-tags">
              {tech_stack.length > 0 ? tech_stack.map(t => <span key={t} className="tech-pill">{t}</span>) : <span className="muted">Not specified</span>}
            </div>
          </div>

          {/* Team (Mock) */}
          <div className="sidebar-card">
            <h3><FontAwesomeIcon icon={faUsers} /> Team</h3>
            <div className="team-list">
              <div className="team-member">
                <div className="avatar small">{post.author[0]}</div>
                <div>
                  <div className="tm-name">@{post.author}</div>
                  <div className="tm-role">Founder</div>
                </div>
              </div>
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
};

export default PostPage;