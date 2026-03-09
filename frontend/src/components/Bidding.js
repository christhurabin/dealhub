import React, { useState } from 'react';
import Reviews from './Reviews';

function Bidding({ product, onClose, onSubmit, onWithdraw }) {
  const [bidderName, setBidderName] = useState('');
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('bid'); // 'bid' or 'reviews'

  // Get bid history from product (supports both bidHistory and bids arrays)
  const bidHistory = product.bidHistory || product.bids || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!bidderName.trim()) {
      setError('Please enter your name');
      return;
    }

    const amount = parseFloat(bidAmount);
    if (isNaN(amount) || amount <= product.currentBid) {
      setError('Bid must be higher than Rs. ' + product.currentBid.toLocaleString('en-IN'));
      return;
    }

    onSubmit(product._id, { bidder: bidderName, amount });
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${product._id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData),
      });

      if (response.ok) {
        alert('Review submitted successfully!');
        // Refresh the product data would require fetching updated product
      } else {
        alert('Failed to submit review');
      }
    } catch (err) {
      alert('Error submitting review');
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal bidding-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>X</button>
        
        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #eee', marginBottom: '20px' }}>
          <button
            onClick={() => setActiveTab('bid')}
            style={{
              padding: '12px 20px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'bid' ? '2px solid #4ecdc4' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'bid' ? '600' : '400',
              color: activeTab === 'bid' ? '#4ecdc4' : '#666'
            }}
          >
            💰 Place Bid
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            style={{
              padding: '12px 20px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'reviews' ? '2px solid #4ecdc4' : '2px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'reviews' ? '600' : '400',
              color: activeTab === 'reviews' ? '#4ecdc4' : '#666',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            ⭐ Reviews 
            {product.totalReviews > 0 && (
              <span style={{ 
                background: '#4ecdc4', 
                color: 'white', 
                borderRadius: '10px', 
                padding: '2px 8px',
                fontSize: '12px'
              }}>
                {product.totalReviews}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'bid' ? (
          <>
            <h2>Place Your Bid</h2>
            
            <div className="modal-product-info">
              <h3>{product.name}</h3>
              <p className="current-bid">Current Bid: Rs. {product.currentBid.toLocaleString('en-IN')}</p>
            </div>

            {/* Bidding History Section */}
            {bidHistory.length > 0 && (
              <div className="bid-history-section">
                <h4>📜 Bid History ({bidHistory.length} bids)</h4>
                <div className="bid-history-list">
                  {bidHistory.slice().reverse().map((bid, index) => (
                    <div 
                      key={index} 
                      className={`bid-history-item ${index === 0 ? 'latest-bid' : ''}`}
                    >
                      <div className="bid-info">
                        <span className="bidder-name">{bid.bidder}</span>
                        <span className="bid-amount">Rs. {bid.amount.toLocaleString('en-IN')}</span>
                      </div>
                      <span className="bid-time">
                        {bid.timestamp ? formatTimestamp(bid.timestamp) : 'Just now'}
                      </span>
                      {index === 0 && <span className="winning-badge">🏆 Winning</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="bidderName">Your Name</label>
                <input
                  type="text"
                  id="bidderName"
                  value={bidderName}
                  onChange={(e) => setBidderName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="bidAmount">Your Bid (Rs.)</label>
                <input
                  type="number"
                  id="bidAmount"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder={'Enter amount > Rs. ' + product.currentBid.toLocaleString('en-IN')}
                  min={product.currentBid + 1}
                  step="1"
                />
              </div>
              
              {error && <p className="error-message">{error}</p>}
              
              <div className="modal-buttons">
                <button type="submit" className="submit-btn">Submit Bid</button>
                {onWithdraw && (
                  <button type="button" className="withdraw-btn" onClick={() => onWithdraw(product)}>
                    Withdraw Bid
                  </button>
                )}
                <button type="button" className="cancel-btn" onClick={onClose}>
                  Cancel
                </button>
              </div>
            </form>
          </>
        ) : (
          <Reviews product={product} onReviewSubmit={handleReviewSubmit} />
        )}
      </div>
    </div>
  );
}

export default Bidding;

