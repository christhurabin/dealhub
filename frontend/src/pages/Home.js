import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-shapes">
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
        </div>
        
        {/* Big Circle Design Element */}
        <div className="hero-center-design">
          <div className="design-ring ring-1"></div>
          <div className="design-ring ring-2"></div>
          <div className="design-ring ring-3"></div>
          <div className="design-icons">
            <div className="design-icon gavel-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
            </div>
            <div className="design-icon trophy-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                <path d="M4 22h16"/>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
              </svg>
            </div>
            <div className="design-icon tag-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                <line x1="7" y1="7" x2="7.01" y2="7"/>
              </svg>
            </div>
            <div className="design-center-circle">
              <span>DH</span>
            </div>
          </div>
        </div>
        
        <div className="hero-content">
          <h1>
            Discover Amazing <span className="highlight">Deals</span><br />
            Bid & Win Big
          </h1>
          <p>
            Join thousands of smart shoppers on DealHub. Find incredible deals on electronics, 
            vehicles, real estate, and more. Place your bids and win amazing products at 
            competitive prices.
          </p>
          <Link to="/properties" className="cta-button">
            Start Bidding Now
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container">
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">G</div>
            <h3>Real-Time Bidding</h3>
            <p>Place bids in real-time and compete with other buyers. Watch the action unfold live and track your winning chances.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">H</div>
            <h3>Diverse Categories</h3>
            <p>Find deals across multiple categories including electronics, vehicles, real estate, furniture, and collectibles.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">S</div>
            <h3>Secure Platform</h3>
            <p>Trade with confidence on our secure bidding platform with end-to-end encryption and buyer protection.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">P</div>
            <h3>Premium Deals</h3>
            <p>Access exclusive deals and discounts available only to our verified members. Save big on quality items.</p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-item">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Active Users</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10K+</span>
            <span className="stat-label">Products Listed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">$2M+</span>
            <span className="stat-label">Total Saved</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Satisfaction Rate</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Saving?</h2>
          <p>Join DealHub today and discover amazing deals on thousands of products.</p>
          <Link to="/properties" className="cta-button">
            Browse All Properties
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;

