const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Vehicles', 'Real Estate', 'Furniture', 'Other']
  },
  listingType: {
    type: String,
    enum: ['bid', 'rent'],
    default: 'bid'
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/300x200?text=No+Image'
  },
  // Location fields for property listings
  address: {
    type: String,
    default: ''
  },
  city: {
    type: String,
    default: ''
  },
  state: {
    type: String,
    default: ''
  },
  latitude: {
    type: Number,
    default: null
  },
  longitude: {
    type: Number,
    default: null
  },
  startingPrice: {
    type: Number,
    required: true,
    min: 0
  },
  currentBid: {
    type: Number,
    default: 0
  },
  highestBidder: {
    type: String,
    default: ''
  },
  bidHistory: [{
    bidder: String,
    amount: Number,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  endDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'ended', 'sold'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  // Reviews/Ratings
  reviews: [{
    userName: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      default: ''
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  averageRating: {
    type: Number,
    default: 0
  },
  totalReviews: {
    type: Number,
    default: 0
  }
});

// Check if auction has ended
productSchema.methods.isAuctionEnded = function() {
  return new Date() > this.endDate;
};

module.exports = mongoose.model('Product', productSchema);

