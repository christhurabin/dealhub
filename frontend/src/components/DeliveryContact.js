import React, { useState } from 'react';

function DeliveryContact({ product, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to backend
    console.log('Delivery details submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal delivery-modal" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>X</button>
          <div className="delivery-success">
            <div className="success-icon-large">✓</div>
            <h2>Delivery Request Submitted!</h2>
            <p>Thank you, {formData.name}!</p>
            <p>Our team will contact you at {formData.phone} or {formData.email} within 24 hours to arrange delivery of:</p>
            <div className="delivery-product-summary">
              <strong>{product.name}</strong>
              <span>Final Bid: Rs. {product.currentBid.toLocaleString('en-IN')}</span>
            </div>
            <p className="support-note">For urgent inquiries, contact: support@dealhub.com</p>
            <button className="submit-btn" onClick={onClose} style={{marginTop: '20px'}}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal delivery-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>X</button>
        
        <div className="delivery-header">
          <h2>🚚 Delivery Details</h2>
          <p className="delivery-subtitle">Winner: <strong>{product.highestBidder}</strong></p>
          <div className="delivery-product-info">
            <span className="product-name">{product.name}</span>
            <span className="product-price">Rs. {product.currentBid.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <form className="delivery-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter email address"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Delivery Address *</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="Enter full delivery address"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                placeholder="Enter city"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="notes">Special Instructions</label>
              <input
                type="text"
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any special instructions"
              />
            </div>
          </div>

          <div className="modal-buttons">
            <button type="submit" className="submit-btn">Submit Delivery Details</button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>

        <div className="delivery-footer">
          <p>Need help? Contact us at <a href="mailto:support@dealhub.com">support@dealhub.com</a></p>
        </div>
      </div>
    </div>
  );
}

export default DeliveryContact;

