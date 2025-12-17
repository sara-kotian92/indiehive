import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from './context/AuthContext';

const LoginPage = () => {
  const { login, user } = useAuth();
  const [username, setUsername] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);
  const [linkHover, setLinkHover] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/home');
    }
  }, [user, navigate]);

  const handleHiveKeyChainLogin = async () => {
    if (!username) {
      toast.error('Enter your Hive Username!');
      return;
    }

    setIsLoggingIn(true);
    const success = await login(username);
    setIsLoggingIn(false);

    if (success) {
      navigate('/home');
    }
  };

  const handleSignup = () => {
    window.open('https://signup.hive.io/', '_blank');
  };

  return (
    <>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.3); }
            50% { box-shadow: 0 0 40px rgba(236, 72, 153, 0.6); }
          }

          @keyframes gradient-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <div style={styles.container}>
        {/* Decorative Background Elements */}
        <div style={styles.bgCircle1}></div>
        <div style={styles.bgCircle2}></div>
        <div style={styles.bgCircle3}></div>

        {/* Floating Particles */}
        <div style={styles.particle1}></div>
        <div style={styles.particle2}></div>
        <div style={styles.particle3}></div>

        <div style={styles.content}>
          {/* Logo with Gradient and Glow */}
          <div style={styles.logoContainer}>
            <div style={styles.logoGlow}></div>
            <div style={styles.logoIcon}>
              <span style={styles.logoText}>IH</span>
            </div>
          </div>

          {/* Animated Title with Gradient */}
          <h1 style={styles.title}>IndieHive</h1>

          {/* Subtitle with Icon */}
          <p style={styles.subtitle}>
            The Indie Developer Platform for the Hive Ecosystem
          </p>
          <p style={styles.tagline}>
            <span style={styles.taglineIcon}>✨</span>
            Fund your ideas. Ship your projects.
            <span style={styles.taglineIcon}>🚀</span>
          </p>

          {/* Feature Badges */}
          <div style={styles.featureBadges}>
            <div style={styles.badge}>
              <span style={styles.badgeIcon}>🔐</span>
              Secure
            </div>
            <div style={styles.badge}>
              <span style={styles.badgeIcon}>⚡</span>
              Fast
            </div>
            <div style={styles.badge}>
              <span style={styles.badgeIcon}>🌐</span>
              Web3
            </div>
          </div>

          {/* Input Group with Enhanced Styling */}
          <div style={styles.inputGroup}>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>👤</span>
              <input
                style={{
                  ...styles.input,
                  ...(isFocused ? styles.inputFocused : {}),
                }}
                type='text'
                placeholder='Enter your Hive username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleHiveKeyChainLogin();
                  }
                }}
                disabled={isLoggingIn}
              />
            </div>

            <button
              onClick={handleHiveKeyChainLogin}
              onMouseEnter={() => setButtonHover(true)}
              onMouseLeave={() => setButtonHover(false)}
              style={{
                ...styles.button,
                ...(buttonHover && !isLoggingIn ? styles.buttonHover : {}),
                ...(isLoggingIn ? styles.buttonDisabled : {}),
              }}
              disabled={isLoggingIn}
            >
              {isLoggingIn && (
                <span style={styles.spinner}></span>
              )}
              {isLoggingIn ? 'Connecting...' : '🔗 Connect Wallet'}
            </button>
          </div>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine}></div>
            <span style={styles.dividerText}>or</span>
            <div style={styles.dividerLine}></div>
          </div>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.instructions}>
              <span style={styles.instructionsText}>New to Hive?</span>
              <span
                onClick={handleSignup}
                onMouseEnter={() => setLinkHover(true)}
                onMouseLeave={() => setLinkHover(false)}
                style={{
                  ...styles.link,
                  ...(linkHover ? styles.linkHover : {}),
                }}
              >
                Create Account →
              </span>
            </p>
          </div>

          {/* Trust Indicators */}
          <div style={styles.trustBadges}>
            <div style={styles.trustBadge}>
              <span style={styles.trustIcon}>🛡️</span>
              <span style={styles.trustText}>Blockchain Powered</span>
            </div>
            <div style={styles.trustBadge}>
              <span style={styles.trustIcon}>💎</span>
              <span style={styles.trustText}>Fully Decentralized</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #FDF2F8 0%, #EFF6FF 50%, #F0FDFA 100%)',
    backgroundSize: '200% 200%',
    animation: 'gradient-shift 15s ease infinite',
    width: '100%',
    padding: '20px',
    position: 'relative',
    overflow: 'hidden',
  },

  // Decorative Background Elements
  bgCircle1: {
    position: 'absolute',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
    top: '-150px',
    left: '-150px',
    animation: 'pulse 8s ease-in-out infinite',
    filter: 'blur(60px)',
  },
  bgCircle2: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
    bottom: '-100px',
    right: '-100px',
    animation: 'pulse 10s ease-in-out infinite',
    filter: 'blur(60px)',
  },
  bgCircle3: {
    position: 'absolute',
    width: '350px',
    height: '350px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
    top: '50%',
    right: '10%',
    animation: 'pulse 12s ease-in-out infinite',
    filter: 'blur(80px)',
  },

  // Floating Particles
  particle1: {
    position: 'absolute',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #EC4899, #F9A8D4)',
    top: '20%',
    left: '15%',
    animation: 'float 4s ease-in-out infinite',
    boxShadow: '0 0 20px rgba(236, 72, 153, 0.6)',
  },
  particle2: {
    position: 'absolute',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #3B82F6, #93C5FD)',
    top: '70%',
    left: '80%',
    animation: 'float 5s ease-in-out infinite 1s',
    boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)',
  },
  particle3: {
    position: 'absolute',
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #EC4899, #3B82F6)',
    top: '40%',
    left: '85%',
    animation: 'float 6s ease-in-out infinite 2s',
    boxShadow: '0 0 25px rgba(236, 72, 153, 0.5)',
  },

  content: {
    textAlign: 'center',
    padding: '60px 40px', // Adjusted padding for better mobile fit
    borderRadius: '32px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(236, 72, 153, 0.2)',
    boxShadow: '0 20px 60px rgba(236, 72, 153, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.5) inset',
    maxWidth: '480px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    animation: 'slideUp 0.6s ease-out, float 6s ease-in-out infinite 1s',
    zIndex: 1,
  },

  logoContainer: {
    position: 'relative',
    marginBottom: '28px',
  },

  logoGlow: {
    position: 'absolute',
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.4), transparent)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    animation: 'glow 2s ease-in-out infinite',
    filter: 'blur(20px)',
  },

  logoIcon: {
    position: 'relative',
    width: '90px',
    height: '90px',
    borderRadius: '24px',
    background: 'linear-gradient(135deg, #EC4899 0%, #F472B6 50%, #3B82F6 100%)',
    backgroundSize: '200% 200%',
    animation: 'gradient-shift 8s ease infinite',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 15px 35px rgba(236, 72, 153, 0.4), 0 5px 15px rgba(59, 130, 246, 0.2)',
    border: '3px solid rgba(255, 255, 255, 0.3)',
  },

  logoText: {
    fontSize: '36px',
    fontWeight: '900',
    color: '#FFFFFF',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
    letterSpacing: '-2px',
  },

  title: {
    fontSize: '3.5rem',
    fontWeight: '900',
    margin: '0 0 16px 0',
    background: 'linear-gradient(135deg, #EC4899 0%, #F472B6 30%, #3B82F6 70%, #60A5FA 100%)',
    backgroundSize: '200% 200%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.04em',
    animation: 'gradient-shift 8s ease infinite',
    textShadow: 'none',
    filter: 'drop-shadow(0 2px 8px rgba(236, 72, 153, 0.2))',
  },

  subtitle: {
    fontSize: '1.125rem',
    marginBottom: '12px',
    color: '#4B5563',
    lineHeight: '1.7',
    fontWeight: '500',
  },

  tagline: {
    fontSize: '1.125rem',
    color: '#3B82F6',
    fontWeight: '700',
    marginBottom: '32px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'center',
  },

  taglineIcon: {
    fontSize: '1.25rem',
    animation: 'pulse 2s ease-in-out infinite',
  },

  featureBadges: {
    display: 'flex',
    gap: '12px',
    marginBottom: '36px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  badge: {
    padding: '10px 18px',
    borderRadius: '24px',
    fontSize: '0.9rem',
    background: 'linear-gradient(135deg, rgba(253, 242, 248, 0.8), rgba(239, 246, 255, 0.8))',
    color: '#BE185D',
    border: '2px solid rgba(236, 72, 153, 0.2)',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    boxShadow: '0 4px 12px rgba(236, 72, 153, 0.1)',
    transition: 'all 0.3s ease',
    cursor: 'default',
  },

  badgeIcon: {
    fontSize: '1.1rem',
  },

  inputGroup: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },

  inputWrapper: {
    position: 'relative',
    width: '100%',
  },

  inputIcon: {
    position: 'absolute',
    left: '18px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '20px',
    zIndex: 1,
    opacity: 0.6,
  },

  input: {
    width: '100%',
    padding: '16px 20px 16px 52px',
    fontSize: '1rem',
    borderRadius: '14px',
    border: '2px solid #E5E7EB',
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontWeight: '500',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  },

  inputFocused: {
    borderColor: '#EC4899',
    boxShadow: '0 0 0 4px rgba(236, 72, 153, 0.1), 0 4px 12px rgba(236, 72, 153, 0.15)',
    transform: 'translateY(-2px)',
  },

  button: {
    width: '100%',
    padding: '16px 24px',
    fontSize: '1.05rem',
    fontWeight: '700',
    borderRadius: '14px',
    border: 'none',
    background: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
    backgroundSize: '200% 200%',
    color: '#FFFFFF',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 20px rgba(236, 72, 153, 0.35), 0 2px 6px rgba(0, 0, 0, 0.1)',
    marginTop: '8px',
    fontFamily: 'inherit',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    position: 'relative',
    overflow: 'hidden',
  },

  buttonHover: {
    background: 'linear-gradient(135deg, #BE185D 0%, #EC4899 100%)',
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 28px rgba(236, 72, 153, 0.45), 0 4px 10px rgba(0, 0, 0, 0.15)',
  },

  buttonDisabled: {
    background: 'linear-gradient(135deg, #F9A8D4 0%, #FBCFE8 100%)',
    cursor: 'not-allowed',
    transform: 'none',
    boxShadow: '0 4px 12px rgba(236, 72, 153, 0.2)',
  },

  spinner: {
    width: '18px',
    height: '18px',
    border: '3px solid rgba(255, 255, 255, 0.3)',
    borderTop: '3px solid #FFFFFF',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    display: 'inline-block',
  },

  divider: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    margin: '32px 0',
    gap: '16px',
  },

  dividerLine: {
    flex: 1,
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #F3F4F6, transparent)',
  },

  dividerText: {
    color: '#9CA3AF',
    fontSize: '0.875rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },

  footer: {
    width: '100%',
  },

  instructions: {
    fontSize: '1rem',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },

  instructionsText: {
    color: '#6B7280',
    fontWeight: '500',
  },

  link: {
    color: '#3B82F6',
    textDecoration: 'none',
    cursor: 'pointer',
    fontWeight: '700',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  },

  linkHover: {
    color: '#1E40AF',
    transform: 'translateX(3px)',
  },

  trustBadges: {
    display: 'flex',
    gap: '20px',
    marginTop: '28px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },

  trustBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    borderRadius: '20px',
    backgroundColor: 'rgba(236, 72, 153, 0.05)',
    border: '1px solid rgba(236, 72, 153, 0.1)',
  },

  trustIcon: {
    fontSize: '1.2rem',
  },

  trustText: {
    fontSize: '0.85rem',
    color: '#6B7280',
    fontWeight: '600',
  },
};

export default LoginPage;
