import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faWallet, faVideo, faImages, faList, faCode, faRocket,
  faHandHoldingUsd, faUsers, faCheck, faSpinner, faPlus, faTrash,
  faLightbulb, faWrench, faGlobe
} from '@fortawesome/free-solid-svg-icons';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./PublishPage.css";

const CATEGORIES = ['DeFi', 'Social', 'Game', 'Tool', 'Infra'];
const STATUS_OPTIONS = ['Idea', 'MVP', 'Live'];
const NEEDS_OPTIONS = [
  { id: 'funding', label: 'Funding', icon: faHandHoldingUsd },
  { id: 'contributors', label: 'Contributors', icon: faUsers },
  { id: 'cofounder', label: 'Co-founder', icon: faRocket },
  { id: 'bounty', label: 'Bounty Work', icon: faWrench },
];

const PublishPage = () => {
  // --- State Management ---
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    category: [],
    status: 'Idea',
    creator: { hive_id: '', experience: '' },
    demo_video: '',
    screenshots: [],
    problem: [''],
    solution: [''],
    description: '',
    target_users: '',
    why_hive: '',
    tech_stack: [],
    progress_percent: 0,
    repo_link: '',
    needs: [],
    funding: { amount: '', currency: 'HBD', milestones: [{ title: '', amount: '' }] },
    bounties: [{ task: '', reward: '', deadline: '' }],
    timeline: '',
    weekly_hours: ''
  });

  const [screenshotInput, setScreenshotInput] = useState('');
  const [techStackInput, setTechStackInput] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [hasKeychain, setHasKeychain] = useState(false);

  // --- Effects ---
  useEffect(() => {
    const checkKeychain = () => {
      if (window.hive_keychain) setHasKeychain(true);
    };
    if (document.readyState === 'complete') checkKeychain();
    else window.addEventListener('load', checkKeychain);

    // Auto-fill username if available
    const savedUser = localStorage.getItem('username');
    if (savedUser) handleChange('creator', { ...formData.creator, hive_id: savedUser });

    return () => window.removeEventListener('load', checkKeychain);
  }, []);

  // --- Handlers ---
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }));
  };

  // Generic Array Helpers
  const addArrayItem = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: [...prev[field], value] }));
  };

  const updateArrayItem = (field, index, value) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    handleChange(field, newArray);
  };

  const removeArrayItem = (field, index) => {
    const newArray = [...formData[field]].filter((_, i) => i !== index);
    handleChange(field, newArray);
  };

  // Specific Helpers
  const toggleSelection = (field, item) => {
    const current = formData[field];
    const updated = current.includes(item)
      ? current.filter(i => i !== item)
      : [...current, item];
    handleChange(field, updated);
  };

  const handlePublish = () => {
    // Validation
    if (!formData.title || !formData.demo_video || !formData.creator.hive_id) {
      toast.error("Please fill in required fields: Title, Hive ID, Demo Video");
      return;
    }

    if (!hasKeychain) {
      toast.error("Hive Keychain is not installed");
      return;
    }

    setIsPublishing(true);

    const permlink = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

    // Construct Operations
    // We post a root comment (the project post)
    // The structured data is stored in json_metadata
    const operation = [
      'comment',
      {
        parent_author: '',
        parent_permlink: 'indiehive40', // Unique Community Tag
        author: formData.creator.hive_id,
        permlink: permlink,
        title: formData.title,
        body: `### ${formData.tagline}\n\n**Category**: ${formData.category.join(', ')}\n**Status**: ${formData.status}\n\n${formData.description}\n\n[Watch Demo](${formData.demo_video})`, // Fallback for standard frontends
        json_metadata: JSON.stringify({
          app: 'indiehive',
          format: 'markdown',
          tags: ['indiehive40', ...formData.category, 'indiehive', 'dev'].map(t => t.toLowerCase()),
          ...formData // The full structured data
        })
      }
    ];

    window.hive_keychain.requestBroadcast(
      formData.creator.hive_id,
      [operation],
      'posting',
      (response) => {
        setIsPublishing(false);
        if (response.success) {
          setShowSuccess(true);
          toast.success("Project Published Successfully!");
          setTimeout(() => setShowSuccess(false), 5000);
        } else {
          toast.error("Publish failed: " + response.message);
        }
      }
    );
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="publish-page">
      <ToastContainer position="top-right" theme="colored" />

      {/* Background Particles */}
      <div className="bg-particle p1"></div>
      <div className="bg-particle p2"></div>

      <div className="container">

        {/* Header */}
        <motion.div className="page-header" {...fadeIn}>
          <h1 className="page-title">Launch Your Project</h1>
          <p className="page-subtitle">Share your vision with the Hive ecosystem</p>
        </motion.div>

        <motion.div className="publish-content" {...fadeIn}>

          {/* 1. Header Details */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">1</span> Essentials</h3>
            <div className="form-grid cols-2">
              <div className="input-group">
                <label className="input-label">Project Title *</label>
                <input
                  type="text" className="modern-input" placeholder="e.g. HiveKeep"
                  value={formData.title} onChange={e => handleChange('title', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Status</label>
                <div className="chip-group">
                  {STATUS_OPTIONS.map(status => (
                    <div
                      key={status}
                      className={`choice-chip ${formData.status === status ? 'active' : ''}`}
                      onClick={() => handleChange('status', status)}
                    >
                      {status}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">One-line Tagline (max 120 chars)</label>
              <input
                type="text" className="modern-input" maxLength={120}
                placeholder="The decentralized password manager for Web3..."
                value={formData.tagline} onChange={e => handleChange('tagline', e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Categories</label>
              <div className="chip-group">
                {CATEGORIES.map(cat => (
                  <div
                    key={cat}
                    className={`choice-chip ${formData.category.includes(cat) ? 'active' : ''}`}
                    onClick={() => toggleSelection('category', cat)}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-grid cols-2">
              <div className="input-group">
                <label className="input-label">Hive Username *</label>
                <div style={{ position: 'relative' }}>
                  <FontAwesomeIcon icon={faWallet} style={{ position: 'absolute', left: 16, top: 20, color: '#9CA3AF' }} />
                  <input
                    type="text" className="modern-input" style={{ paddingLeft: 44 }}
                    placeholder="username"
                    value={formData.creator.hive_id}
                    onChange={e => handleNestedChange('creator', 'hive_id', e.target.value)}
                  />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Experience / Credibility</label>
                <input
                  type="text" className="modern-input"
                  placeholder="e.g. Built @splinterlands, 5y React dev..."
                  value={formData.creator.experience}
                  onChange={e => handleNestedChange('creator', 'experience', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 2. Demo */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">2</span> Demo</h3>
            <div className="input-group">
              <label className="input-label">Demo Video URL (YouTube/Loom/IPFS) * <span>Required</span></label>
              <input
                type="url" className="modern-input" placeholder="https://..."
                value={formData.demo_video} onChange={e => handleChange('demo_video', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Screenshots (Optional)</label>
              <div className="dynamic-list">
                {formData.screenshots.map((url, idx) => (
                  <div key={idx} className="list-row">
                    <input
                      className="modern-input" placeholder="Image URL..."
                      value={url} onChange={e => updateArrayItem('screenshots', idx, e.target.value)}
                    />
                    <button className="remove-btn" onClick={() => removeArrayItem('screenshots', idx)}>
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>
                ))}
                <button className="add-btn" onClick={() => addArrayItem('screenshots', '')}>
                  <FontAwesomeIcon icon={faPlus} /> Add Screenshot
                </button>
              </div>
            </div>
          </div>

          {/* 3. Problem/Solution */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">3</span> The Pitch</h3>
            <div className="form-grid cols-2">
              <div className="input-group">
                <label className="input-label">Problem (3 points max)</label>
                <div className="dynamic-list">
                  {formData.problem.map((item, idx) => (
                    <div key={idx} className="list-row">
                      <input
                        className="modern-input" placeholder="Problem point..."
                        value={item} onChange={e => updateArrayItem('problem', idx, e.target.value)}
                      />
                      {idx > 0 && (
                        <button className="remove-btn" onClick={() => removeArrayItem('problem', idx)}>
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      )}
                    </div>
                  ))}
                  {formData.problem.length < 3 && (
                    <button className="add-btn" onClick={() => addArrayItem('problem', '')}>
                      <FontAwesomeIcon icon={faPlus} /> Add Point
                    </button>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Solution (3 points max)</label>
                <div className="dynamic-list">
                  {formData.solution.map((item, idx) => (
                    <div key={idx} className="list-row">
                      <input
                        className="modern-input" placeholder="Solution point..."
                        value={item} onChange={e => updateArrayItem('solution', idx, e.target.value)}
                      />
                      {idx > 0 && (
                        <button className="remove-btn" onClick={() => removeArrayItem('solution', idx)}>
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      )}
                    </div>
                  ))}
                  {formData.solution.length < 3 && (
                    <button className="add-btn" onClick={() => addArrayItem('solution', '')}>
                      <FontAwesomeIcon icon={faPlus} /> Add Point
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Details */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">4</span> Deep Dive</h3>
            <div className="input-group">
              <label className="input-label">Detailed Description</label>
              <textarea
                className="modern-textarea" placeholder="Explain your project in detail..."
                value={formData.description} onChange={e => handleChange('description', e.target.value)}
              />
            </div>
            <div className="form-grid cols-2">
              <div className="input-group">
                <label className="input-label">Target Users</label>
                <input
                  type="text" className="modern-input" placeholder="e.g. Gamers, DeFi Traders..."
                  value={formData.target_users} onChange={e => handleChange('target_users', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Why Hive?</label>
                <input
                  type="text" className="modern-input" placeholder="Why build on Hive?"
                  value={formData.why_hive} onChange={e => handleChange('why_hive', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 5. Tech & Progress */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">5</span> Build Status</h3>
            <div className="form-grid cols-2">
              <div className="input-group">
                <label className="input-label">Tech Stack (Enter to add)</label>
                <input
                  type="text" className="modern-input"
                  placeholder="React, Hive.js..."
                  value={techStackInput}
                  onChange={e => setTechStackInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && techStackInput) {
                      addArrayItem('tech_stack', techStackInput);
                      setTechStackInput('');
                    }
                  }}
                />
                <div className="chip-group">
                  {formData.tech_stack.map((stack, i) => (
                    <span key={i} className="choice-chip active" onClick={() => removeArrayItem('tech_stack', i)}>
                      {stack} ×
                    </span>
                  ))}
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Progress: {formData.progress_percent}%</label>
                <div className="range-container">
                  <input
                    type="range" min="0" max="100"
                    value={formData.progress_percent}
                    onChange={e => handleChange('progress_percent', parseInt(e.target.value))}
                  />
                </div>
                <input
                  type="url" className="modern-input" placeholder="Repo Link (Optional)"
                  style={{ marginTop: 10 }}
                  value={formData.repo_link} onChange={e => handleChange('repo_link', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 6. Needs */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">6</span> What Do You Need?</h3>
            <div className="cards-grid">
              {NEEDS_OPTIONS.map(opt => (
                <div
                  key={opt.id}
                  className={`selection-card ${formData.needs.includes(opt.id) ? 'selected' : ''}`}
                  onClick={() => toggleSelection('needs', opt.id)}
                >
                  <FontAwesomeIcon icon={opt.icon} className="card-icon" />
                  <div className="card-title">{opt.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Funding Details (Conditional) */}
          <AnimatePresence>
            {formData.needs.includes('funding') && (
              <motion.div className="form-section" key="funding-section" {...fadeIn}>
                <h3 className="section-title" style={{ color: '#EC4899' }}>
                  <FontAwesomeIcon icon={faHandHoldingUsd} style={{ marginRight: 10 }} /> Funding Request
                </h3>
                <div className="form-grid cols-2">
                  <div className="input-group">
                    <label className="input-label">Amount Needed</label>
                    <input
                      type="number" className="modern-input" placeholder="1000"
                      value={formData.funding.amount}
                      onChange={e => handleNestedChange('funding', 'amount', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Currency</label>
                    <select
                      className="modern-select"
                      value={formData.funding.currency}
                      onChange={e => handleNestedChange('funding', 'currency', e.target.value)}
                    >
                      <option>HBD</option>
                      <option>HIVE</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {formData.needs.includes('bounty') && (
              <motion.div className="form-section" key="bounty-section" {...fadeIn}>
                <h3 className="section-title" style={{ color: '#3B82F6' }}>
                  <FontAwesomeIcon icon={faWrench} style={{ marginRight: 10 }} /> Bounty Tasks
                </h3>
                <div className="dynamic-list">
                  {formData.bounties.map((bounty, idx) => (
                    <div key={idx} className="bounty-card" style={{ padding: 15, background: '#F3F4F6', borderRadius: 12, marginBottom: 10 }}>
                      <div className="form-grid cols-3" style={{ marginBottom: 8 }}>
                        <input
                          className="modern-input" placeholder="Task Title"
                          value={bounty.task}
                          onChange={e => {
                            const newBounties = [...formData.bounties];
                            newBounties[idx].task = e.target.value;
                            handleChange('bounties', newBounties);
                          }}
                        />
                        <input
                          className="modern-input" placeholder="Reward (e.g. 100 HIVE)"
                          value={bounty.reward}
                          onChange={e => {
                            const newBounties = [...formData.bounties];
                            newBounties[idx].reward = e.target.value;
                            handleChange('bounties', newBounties);
                          }}
                        />
                        <input
                          className="modern-input" placeholder="Deadline"
                          value={bounty.deadline}
                          onChange={e => {
                            const newBounties = [...formData.bounties];
                            newBounties[idx].deadline = e.target.value;
                            handleChange('bounties', newBounties);
                          }}
                        />
                      </div>
                      <button
                        className="remove-btn"
                        style={{ width: '100%' }}
                        onClick={() => {
                          const newBounties = formData.bounties.filter((_, i) => i !== idx);
                          handleChange('bounties', newBounties);
                        }}
                      >
                        Remove Task
                      </button>
                    </div>
                  ))}
                  <button
                    className="add-btn"
                    onClick={() => {
                      handleChange('bounties', [...formData.bounties, { task: '', reward: '', deadline: '' }]);
                    }}
                  >
                    <FontAwesomeIcon icon={faPlus} /> Add Bounty Task
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Timeline */}
          <div className="form-section">
            <h3 className="section-title"><span className="section-number">8</span> Commitment</h3>
            <div className="form-grid cols-2">
              <div className="input-group">
                <label className="input-label">Expected Launch Timeline</label>
                <input
                  type="text" className="modern-input" placeholder="e.g. Q3 2025"
                  value={formData.timeline} onChange={e => handleChange('timeline', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Weekly Hours Committed</label>
                <input
                  type="number" className="modern-input" placeholder="20"
                  value={formData.weekly_hours} onChange={e => handleChange('weekly_hours', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="submit-container">
            {showSuccess ? (
              <div className="success-overlay">
                <FontAwesomeIcon icon={faCheck} className="success-icon" />
                <h2>Published Successfully!</h2>
              </div>
            ) : (
              <button
                className="publish-btn"
                onClick={handlePublish}
                disabled={isPublishing}
              >
                {isPublishing ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faRocket} />}
                {isPublishing ? 'Broadcasting...' : 'Launch Project'}
              </button>
            )}
          </div>

        </motion.div>

      </div>
    </div>
  );
};

export default PublishPage;
