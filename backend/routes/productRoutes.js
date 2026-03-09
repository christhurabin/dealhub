const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create new product
router.post('/', async (req, res) => {
  const product = new Product({
    name: req.body.name,
    description: req.body.description,
    category: req.body.category,
    imageUrl: req.body.imageUrl,
    startingPrice: req.body.startingPrice,
    currentBid: req.body.startingPrice,
    endDate: req.body.endDate
  });

  try {
    const newProduct = await product.save();
    
    // Broadcast new product to all clients
    const io = req.app.get('io');
    if (io) {
      io.emit('productCreated', newProduct);
    }
    
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Place a bid on product
router.post('/:id/bid', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if auction has ended
    if (new Date() > product.endDate) {
      return res.status(400).json({ message: 'Auction has ended' });
    }

    const { bidder, amount } = req.body;

    // Validate bid amount
    if (amount <= product.currentBid) {
      return res.status(400).json({ 
        message: `Bid must be higher than current bid of Rs.${product.currentBid}` 
      });
    }

    // Update product with new bid
    product.currentBid = amount;
    product.highestBidder = bidder;
    product.bidHistory.push({ bidder, amount, timestamp: new Date() });

    const updatedProduct = await product.save();
    
    // Emit socket event for real-time bid update
    const io = req.app.get('io');
    if (io) {
      // Emit to all clients
      io.emit('bidUpdate', {
        productId: product._id,
        currentBid: updatedProduct.currentBid,
        highestBidder: updatedProduct.highestBidder,
        bidHistory: updatedProduct.bidHistory,
        timestamp: new Date()
      });
    }
    
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // Broadcast update
    const io = req.app.get('io');
    if (io) {
      io.emit('productUpdate', product);
    }
    
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // Broadcast deletion
    const io = req.app.get('io');
    if (io) {
      io.emit('productDeleted', { productId: req.params.id });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add review to product
router.post('/:id/reviews', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { userName, rating, comment } = req.body;

    // Validate rating
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    // Add review
    const review = {
      userName: userName || 'Anonymous',
      rating,
      comment: comment || '',
      date: new Date()
    };

    product.reviews.push(review);

    // Calculate average rating
    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.averageRating = Math.round((totalRating / product.reviews.length) * 10) / 10;
    product.totalReviews = product.reviews.length;

    const updatedProduct = await product.save();
    
    // Emit update event
    const io = req.app.get('io');
    if (io) {
      io.emit('productUpdate', updatedProduct);
    }
    
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get reviews for a product
router.get('/:id/reviews', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product.reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Withdraw last bid
router.post('/:id/withdraw', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { bidder } = req.body;
    
    // Check if auction has ended
    if (new Date() > product.endDate) {
      return res.status(400).json({ message: 'Auction has ended' });
    }

    // Check if there are any bids
    if (!product.bidHistory || product.bidHistory.length === 0) {
      return res.status(400).json({ message: 'No bids to withdraw' });
    }

    // Find and remove the last bid by this bidder
    const bidIndex = product.bidHistory.findIndex(b => b.bidder === bidder);
    if (bidIndex === -1) {
      return res.status(400).json({ message: 'No bid found for this bidder' });
    }

    // Remove the bid
    product.bidHistory.splice(bidIndex, 1);

    // Update current bid and highest bidder
    if (product.bidHistory.length > 0) {
      const lastBid = product.bidHistory[product.bidHistory.length - 1];
      product.currentBid = lastBid.amount;
      product.highestBidder = lastBid.bidder;
    } else {
      product.currentBid = product.startingPrice;
      product.highestBidder = '';
    }

    const updatedProduct = await product.save();
    
    // Emit update event
    const io = req.app.get('io');
    if (io) {
      io.emit('bidUpdate', {
        productId: product._id,
        currentBid: updatedProduct.currentBid,
        highestBidder: updatedProduct.highestBidder,
        bidHistory: updatedProduct.bidHistory,
        timestamp: new Date()
      });
    }
    
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

