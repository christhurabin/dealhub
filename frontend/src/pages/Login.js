import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('buyer');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [formFocused, setFormFocused] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('userType', userType);
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
    }, 1500);
  };

  // Generate floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10
  }));

  return (
    <div className="login-page">
      {/* Floating Particles Background */}
      <div className="login-particles">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`
            }}
          />
        ))}
      </div>

      {/* Left Panel - Branding */}
      <div className="login-brand-panel">
        <div className="brand-panel-content">
          <div className="brand-logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">DealHub</span>
          </div>
          
          <h1 className="brand-title">
            {userType === 'buyer' ? 'Find Amazing Deals' : 'Grow Your Business'}
          </h1>
          <p className="brand-subtitle">
            {userType === 'buyer' 
              ? 'Join thousands of smart shoppers and win incredible products at unbeatable prices through our exciting bidding system.'
              : 'List your products, attract more buyers, and maximize your sales with our powerful seller platform.'
            }
          </p>

          {/* Floating Animated Icons */}
          <div className="floating-icons">
            <div className="float-icon icon-1">💰</div>
            <div className="float-icon icon-2">🏆</div>
            <div className="float-icon icon-3">🎯</div>
            <div className="float-icon icon-4">⚡</div>
            <div className="float-icon icon-5">💎</div>
          </div>

          {/* Stats Preview */}
          <div className="brand-stats">
            <div className="stat-box">
              <span className="stat-value">50K+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">10K+</span>
              <span className="stat-label">Deals Won</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">$2M+</span>
              <span className="stat-label">Saved</span>
            </div>
          </div>
        </div>

        {/* Decorative Circles */}
        <div className="brand-decorations">
          <div className="decor-circle decor-1"></div>
          <div className="decor-circle decor-2"></div>
          <div className="decor-circle decor-3"></div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="login-form-panel">
        <div className="form-panel-container">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to continue your journey</p>
          </div>

          {/* User Type Toggle */}
          <div className={`user-type-selector ${userType}`}>
            <button 
              className={`type-btn buyer-btn ${userType === 'buyer' ? 'active' : ''}`}
              onClick={() => setUserType('buyer')}
            >
              <span className="type-icon">🛒</span>
              <span className="type-label">I'm a Buyer</span>
              <span className="type-desc">Find & win deals</span>
            </button>
            <button 
              className={`type-btn seller-btn ${userType === 'seller' ? 'active' : ''}`}
              onClick={() => setUserType('seller')}
            >
              <span className="type-icon">💰</span>
              <span className="type-label">I'm a Seller</span>
              <span className="type-desc">List & sell products</span>
            </button>
            <div className={`type-indicator ${userType}`}></div>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className={`form-group ${formFocused === 'email' ? 'focused' : ''}`}>
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFormFocused('email')}
                  onBlur={() => setFormFocused(null)}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className={`form-group ${formFocused === 'password' ? 'focused' : ''}`}>
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFormFocused('password')}
                  onBlur={() => setFormFocused(null)}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-wrapper">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span className="checkmark"></span>
                <span className="checkbox-label">Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            <button 
              type="submit" 
              className={`login-btn ${userType}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading-spinner"></span>
              ) : (
                <>
                  <span>Sign In as {userType === 'buyer' ? 'Buyer' : 'Seller'}</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>

          <div className="login-divider">
            <span>or continue with</span>
          </div>

          <div className="social-login">
            <button className="social-btn google">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button className="social-btn facebook">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>

          <p className="signup-link">
            Don't have an account? 
            <Link to="/register"> Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

