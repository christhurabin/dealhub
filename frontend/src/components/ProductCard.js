import React, { useState, useEffect } from 'react';

function ProductCard({ product, onBid, countdown, onDeliveryContact }) {
  const isAuctionEnded = new Date(product.endDate) < new Date();
  
  const [localCountdown, setLocalCountdown] = useState(null);
  
  useEffect(() => {
    if (countdown) {
      setLocalCountdown(countdown);
    }
  }, [countdown]);

  const formatCountdown = (timer) => {
    if (!timer || timer.ended) return 'Ended';
    const { days, hours, minutes, seconds } = timer;
    if (days > 0) return days + 'd ' + hours + 'h';
    if (hours > 0) return hours + 'h ' + minutes + 'm ' + seconds + 's';
    if (minutes > 0) return minutes + 'm ' + seconds + 's';
    return seconds + 's';
  };

  const getCountdownClass = (timer) => {
    if (!timer || timer.ended) return 'countdown-ended';
    if (timer.total < 300000) return 'countdown-urgent';
    if (timer.total < 3600000) return 'countdown-soon';
    return 'countdown-normal';
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getBadgeClass = () => {
    if (isAuctionEnded || product.status === 'ended') return 'ended';
    if (product.status === 'sold') return 'sold';
    return 'active';
  };

  const getBadgeText = () => {
    if (isAuctionEnded || product.status === 'ended') return 'Ended';
    if (product.status === 'sold') return 'Sold';
    if (product.listingType === 'rent') return 'For Rent';
    return 'For Bid';
  };

  const showWinnerSection = isAuctionEnded && product.bidHistory && product.bidHistory.length > 0;

  const handleDeliveryClick = () => {
    if (onDeliveryContact) {
      onDeliveryContact(product);
    }
  };

  return (
    <div className="product-card">
      <span className={'product-badge ' + getBadgeClass()}>
        {getBadgeText()}
      </span>
      <div className="product-image-container">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="product-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
          }}
        />
        <div className="product-overlay"></div>
        <span className="product-category">{product.category}</span>
        {localCountdown && !localCountdown.ended && (
          <div className={'countdown-timer ' + getCountdownClass(localCountdown)}>
            {'⏰ ' + formatCountdown(localCountdown)}
          </div>
        )}
        {localCountdown && localCountdown.ended && (
          <div className="countdown-timer countdown-ended">
            ⏰ Auction Ended
          </div>
        )}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price-container">
          <div>
            <div className="product-price">
              Rs. {product.currentBid.toLocaleString('en-IN')}
            </div>
            <span className="product-starting">
              Start: Rs. {product.startingPrice.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
        <div className="product-meta">
          <div className="product-meta-item">
            <span className="meta-icon">⏱</span>
            <span>{formatDate(product.endDate)}</span>
          </div>
          {product.highestBidder && (
            <div className="product-meta-item winner">
              <span className="meta-icon">👤</span>
              <span>{product.highestBidder}</span>
            </div>
          )}
          {product.totalReviews > 0 && (
            <div className="product-meta-item rating">
              <span className="meta-icon">⭐</span>
              <span>{product.averageRating?.toFixed(1) || '0.0'} ({product.totalReviews})</span>
            </div>
          )}
        </div>
        {product.bidHistory && product.bidHistory.length > 0 && (
          <div className="bid-history-indicator">
            <span className="live-badge">🔴 LIVE</span>
            <span className="bid-count">{product.bidHistory.length} bid(s)</span>
            <button 
              className="view-bids-btn"
              onClick={(e) => {
                e.stopPropagation();
                onBid(product);
              }}
            >
              View All Bids
            </button>
          </div>
        )}
        {showWinnerSection && (
          <div className="winner-section">
            <div className="winner-info">
              <span className="winner-label">🏆 Winner:</span>
              <span className="winner-name">{product.highestBidder}</span>
            </div>
            <button 
              className="delivery-contact-btn"
              onClick={handleDeliveryClick}
            >
              🚚 Contact for Delivery
            </button>
          </div>
        )}
        <button 
          className="bid-button"
          onClick={() => onBid(product)}
          disabled={isAuctionEnded || product.status === 'ended'}
        >
          {isAuctionEnded ? 'Expired' : product.listingType === 'rent' ? 'Rent Now' : 'Place Bid'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

