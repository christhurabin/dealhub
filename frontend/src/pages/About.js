import React from 'react';

function About() {
  return (
    <div className="container" style={{ paddingTop: '100px' }}>
      <div className="page-header">
        <h1>About DealHub</h1>
        <p>Learn more about our mission and vision</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            At DealHub, we believe everyone deserves access to amazing deals. Our platform 
            connects buyers and sellers in a dynamic marketplace where competitive bidding 
            ensures prices for fair everyone.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us</h2>
          <div className="about-features">
            <div className="about-feature">
              <div className="about-icon">S</div>
              <h3>Secure Trading</h3>
              <p>Every transaction is protected with industry-leading security measures</p>
            </div>
            <div className="about-feature">
              <div className="about-icon">T</div>
              <h3>Transparent Process</h3>
              <p>Real-time bidding with complete visibility for all participants</p>
            </div>
            <div className="about-feature">
              <div className="about-icon">G</div>
              <h3>Great Savings</h3>
              <p>Our competitive marketplace helps you save up to 70% on quality items</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2024, DealHub started with a simple idea: make bidding accessible 
            to everyone. What began as a small platform has grown into a thriving 
            marketplace with thousands of active users and millions in transactions.
          </p>
          <p>
            Today, we continue to innovate and improve our platform, adding new features 
            and expanding our reach to serve more customers around the world.
          </p>
        </div>

        <div className="about-section">
          <h2>Join Our Community</h2>
          <p>
            Whether you're looking to find great deals or sell items quickly, DealHub 
            is the perfect platform for you. Join thousands of satisfied users today!
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;

