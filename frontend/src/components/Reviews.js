import React, { useState } from 'react';

function Reviews({ product, onReviewSubmit }) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const reviews = product?.reviews || [];
  const averageRating = product?.averageRating || 0;
  const totalReviews = product?.totalReviews || 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!rating || rating < 1 || rating > 5) {
      setError('Please select a rating (1-5 stars)');
      return;
    }

    if (onReviewSubmit) {
      onReviewSubmit({
        userName: userName || 'Anonymous',
        rating,
        comment
      });
    }

    // Reset form
    setUserName('');
    setRating(5);
    setComment('');
    setShowReviewForm(false);
  };

  const renderStars = (rating, interactive = false, onRate = null) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          onClick={() => interactive && onRate && onRate(i)}
          style={{
            cursor: interactive ? 'pointer' : 'default',
            color: i <= rating ? '#FFD700' : '#ddd',
            fontSize: interactive ? '24px' : '16px',
            marginRight: '2px'
          }}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div style={{ marginTop: '20px' }}>
      {/* Rating Summary */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '10px',
        marginBottom: '15px',
        padding: '15px',
        background: '#f8f9fa',
        borderRadius: '8px'
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#333' }}>
          {averageRating.toFixed(1)}
        </div>
        <div>
          <div style={{ display: 'flex', gap: '2px' }}>
            {renderStars(Math.round(averageRating))}
          </div>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
            {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
          </div>
        </div>
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          style={{
            marginLeft: 'auto',
            padding: '8px 16px',
            background: '#4ecdc4',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          + Add Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <form onSubmit={handleSubmit} style={{
          background: '#fff',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #ddd',
          marginBottom: '20px'
        }}>
          <h4 style={{ marginTop: 0, marginBottom: '15px' }}>Write a Review</h4>
          
          {error && (
            <div style={{ color: 'red', marginBottom: '10px', fontSize: '14px' }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Your Rating *
            </label>
            <div style={{ display: 'flex', gap: '5px' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  style={{
                    cursor: 'pointer',
                    fontSize: '28px',
                    color: star <= rating ? '#FFD700' : '#ddd'
                  }}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Your Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
              Your Review (optional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this product..."
              rows={3}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                background: '#4ecdc4',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Submit Review
            </button>
            <button
              type="button"
              onClick={() => setShowReviewForm(false)}
              style={{
                padding: '10px 20px',
                background: '#f0f0f0',
                color: '#333',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      <div>
        <h4 style={{ marginBottom: '15px' }}>Customer Reviews</h4>
        
        {reviews.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '30px', 
            color: '#666',
            background: '#f8f9fa',
            borderRadius: '8px'
          }}>
            No reviews yet. Be the first to review this product!
          </div>
        ) : (
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {[...reviews].reverse().map((review, index) => (
              <div 
                key={index} 
                style={{
                  padding: '15px',
                  borderBottom: index < reviews.length - 1 ? '1px solid #eee' : 'none'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ fontWeight: '600', color: '#333' }}>
                    {review.userName}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {renderStars(review.rating)}
                    <span style={{ fontSize: '12px', color: '#999' }}>
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                {review.comment && (
                  <p style={{ margin: '0', color: '#555', fontSize: '14px', lineHeight: '1.5' }}>
                    {review.comment}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Reviews;

