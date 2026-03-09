
import React, { useState, useEffect, useRef, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import Bidding from '../components/Bidding';
import DeliveryContact from '../components/DeliveryContact';
import SearchFilter from '../components/SearchFilter';
import AddProduct from '../components/AddProduct';
import MapView from '../components/MapView';
import { io } from 'socket.io-client';

// Demo products with location data
const demoProducts = [
  {
    _id: '1',
    name: 'Modern Downtown Apartment',
    description: 'Beautiful 2-bedroom apartment in the heart of downtown with stunning city views. Recently renovated with modern amenities.',
    category: 'Real Estate',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
    address: '123 Main Street, Downtown',
    city: 'Mumbai',
    state: 'Maharashtra',
    latitude: 19.0760,
    longitude: 72.8777,
    startingPrice: 50000,
    currentBid: 65000,
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'John D.',
    bidHistory: [
      { bidder: 'Alice M.', amount: 55000, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { bidder: 'Bob K.', amount: 60000, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
      { bidder: 'John D.', amount: 65000, timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '2',
    name: 'Luxury SUV 2024',
    description: 'Premium luxury SUV with all-wheel drive, leather interior, and advanced safety features. Low mileage.',
    category: 'Vehicles',
    listingType: 'bid',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?w=400',
    address: 'Auto Showroom, Sector 15',
    city: 'Delhi',
    state: 'Delhi',
    latitude: 28.6139,
    longitude: 77.2090,
    startingPrice: 3750000,
    currentBid: 4350000,
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Mike R.',
    bidHistory: [
      { bidder: 'Car Lover', amount: 3800000, timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
      { bidder: 'Dealer X', amount: 4000000, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
      { bidder: 'Mike R.', amount: 4200000, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { bidder: 'AutoFan', amount: 4350000, timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '3',
    name: 'MacBook Pro M3',
    description: 'Latest Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD. Perfect for professionals.',
    category: 'Electronics',
    listingType: 'bid',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    address: 'Tech Store, MG Road',
    city: 'Bangalore',
    state: 'Karnataka',
    latitude: 12.9716,
    longitude: 77.5946,
    startingPrice: 150000,
    currentBid: 175000,
    endDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Sarah K.',
    bidHistory: [
      { bidder: 'DevPro', amount: 155000, timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000) },
      { bidder: 'TechGuru', amount: 165000, timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000) },
      { bidder: 'Sarah K.', amount: 175000, timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '4',
    name: 'Beachfront Villa',
    description: 'Stunning beachfront villa with private pool, 4 bedrooms, and breathtaking ocean views.',
    category: 'Real Estate',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400',
    address: 'Coastal Highway, Near Beach',
    city: 'Goa',
    state: 'Goa',
    latitude: 15.2993,
    longitude: 74.1240,
    startingPrice: 250000,
    currentBid: 350000,
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Emma W.',
    bidHistory: [
      { bidder: 'LuxuryBuyer', amount: 280000, timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      { bidder: 'Emma W.', amount: 350000, timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '5',
    name: 'Vintage Leather Sofa',
    description: 'Premium Italian leather sofa in excellent condition. Perfect for modern living rooms.',
    category: 'Furniture',
    listingType: 'bid',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
    address: 'Furniture Hub, Infantry Road',
    city: 'Bangalore',
    state: 'Karnataka',
    latitude: 12.9750,
    longitude: 77.5900,
    startingPrice: 100000,
    currentBid: 120000,
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Lisa M.',
    bidHistory: [
      { bidder: 'HomeDecor', amount: 105000, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
      { bidder: 'FurnitureHub', amount: 115000, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
      { bidder: 'Lisa M.', amount: 120000, timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '6',
    name: 'Gaming Desktop PC',
    description: 'High-end gaming PC with RTX 4090, i9 processor, 64GB RAM. Ready to play!',
    category: 'Electronics',
    listingType: 'bid',
    imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400',
    address: 'Cyber City, IT Park',
    city: 'Hyderabad',
    state: 'Telangana',
    latitude: 17.3850,
    longitude: 78.4867,
    startingPrice: 210000,
    currentBid: 235000,
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Gamer123',
    bidHistory: [
      { bidder: 'PCMaster', amount: 215000, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
      { bidder: 'TechGamer', amount: 225000, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { bidder: 'Gamer123', amount: 235000, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '7',
    name: 'Office Space - Downtown',
    description: 'Prime commercial office space in business district, 2000 sq ft, fully furnished.',
    category: 'Real Estate',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
    address: 'Business Park, Connaught Place',
    city: 'Delhi',
    state: 'Delhi',
    latitude: 28.6328,
    longitude: 77.2197,
    startingPrice: 80000,
    currentBid: 100000,
    endDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'TechCorp',
    bidHistory: [
      { bidder: 'StartupHub', amount: 85000, timestamp: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
      { bidder: 'BusinessOwner', amount: 92000, timestamp: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000) },
      { bidder: 'TechCorp', amount: 100000, timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '8',
    name: 'Honda City Car',
    description: 'Well maintained Honda City for monthly rental. Includes insurance and maintenance.',
    category: 'Vehicles',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400',
    address: 'Car Rental Hub, Airport Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    latitude: 13.0827,
    longitude: 80.2707,
    startingPrice: 25000,
    currentBid: 32000,
    endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Rahul S.',
    bidHistory: [
      { bidder: 'Commuter01', amount: 27000, timestamp: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000) },
      { bidder: 'Rahul S.', amount: 32000, timestamp: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '9',
    name: 'Penthouse Suite',
    description: 'Luxurious penthouse with panoramic city views, private terrace, and premium amenities.',
    category: 'Real Estate',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    address: 'Sky Tower, Worli',
    city: 'Mumbai',
    state: 'Maharashtra',
    latitude: 19.0176,
    longitude: 72.8479,
    startingPrice: 150000,
    currentBid: 180000,
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'Vipul K.',
    bidHistory: [
      { bidder: 'RealEstateKing', amount: 160000, timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) },
      { bidder: 'Vipul K.', amount: 180000, timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '10',
    name: 'Toyota Innova Crysta',
    description: 'Premium 7-seater SUV for rent. Well maintained with full insurance coverage.',
    category: 'Vehicles',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400',
    address: 'Rental Office, Banashankari',
    city: 'Bangalore',
    state: 'Karnataka',
    latitude: 12.9250,
    longitude: 77.5648,
    startingPrice: 35000,
    currentBid: 42000,
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'FamilyTravels',
    bidHistory: [
      { bidder: 'FamilyTravels', amount: 42000, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '11',
    name: 'iPhone 15 Pro Max',
    description: 'Latest iPhone for monthly rental. Includes damage insurance.',
    category: 'Electronics',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
    address: 'Tech Rental Hub, Mall Road',
    city: 'Delhi',
    state: 'Delhi',
    latitude: 28.6139,
    longitude: 77.2090,
    startingPrice: 5000,
    currentBid: 6500,
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'TechRenter',
    bidHistory: [
      { bidder: 'TechRenter', amount: 6500, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '12',
    name: 'Royal Enfield Bullet',
    description: 'Classic motorcycle for daily or weekly rental. Well maintained.',
    category: 'Vehicles',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c3d?w=400',
    address: 'Bike Rental Shop, FC Road',
    city: 'Pune',
    state: 'Maharashtra',
    latitude: 18.5204,
    longitude: 73.8567,
    startingPrice: 1500,
    currentBid: 2000,
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'BikeEnthusiast',
    bidHistory: [
      { bidder: 'BikeEnthusiast', amount: 2000, timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '13',
    name: 'Designer Wedding Hall',
    description: 'Beautiful wedding hall for rent. Seats 500 guests, includes catering kitchen.',
    category: 'Real Estate',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400',
    address: 'Grand Banquet Hall, City Center',
    city: 'Hyderabad',
    state: 'Telangana',
    latitude: 17.3850,
    longitude: 78.4867,
    startingPrice: 100000,
    currentBid: 150000,
    endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'WeddingPlanner',
    bidHistory: [
      { bidder: 'WeddingPlanner', amount: 150000, timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '14',
    name: 'Canon EOS R5 Camera',
    description: 'Professional camera with lenses for event photography rental.',
    category: 'Electronics',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    address: 'Camera Rentals, Film City',
    city: 'Mumbai',
    state: 'Maharashtra',
    latitude: 19.0760,
    longitude: 72.8777,
    startingPrice: 8000,
    currentBid: 12000,
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'PhotographerPro',
    bidHistory: [
      { bidder: 'PhotographerPro', amount: 12000, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
    _id: '15',
    name: 'Entire Floor - IT Park',
    description: 'Full floor office space in IT park, 5000 sq ft, furnished.',
    category: 'Real Estate',
    listingType: 'rent',
    imageUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400',
    address: 'Tech Park, Whitefield',
    city: 'Bangalore',
    state: 'Karnataka',
    latitude: 12.9716,
    longitude: 77.5946,
    startingPrice: 250000,
    currentBid: 320000,
    endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    highestBidder: 'StartupCompany',
    bidHistory: [
      { bidder: 'StartupCompany', amount: 320000, timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000) }
    ]
  }
];

function Properties({ pageType = 'properties' }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDeliveryContact, setShowDeliveryContact] = useState(false);
  const [deliveryProduct, setDeliveryProduct] = useState(null);
  const [useDemo, setUseDemo] = useState(false);
  const [liveNotifications, setLiveNotifications] = useState([]);
  const [countdownTimers, setCountdownTimers] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [listingType, setListingType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  
  // View toggle state
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'

  const socketRef = useRef(null);
  const API_URL = 'http://localhost:5000/api/products';

  // Categories based on page type
  const getCategories = () => {
    switch(pageType) {
      case 'products':
        return ['All', 'Electronics', 'Vehicles', 'Furniture', 'Other'];
      case 'properties':
        return ['All', 'Real Estate'];
      case 'rentals':
        return ['All', 'Electronics', 'Vehicles', 'Real Estate', 'Furniture', 'Other'];
      default:
        return ['All', 'Electronics', 'Vehicles', 'Real Estate', 'Furniture', 'Other'];
    }
  };
  
  const categories = getCategories();
  
  // Page titles based on page type
  const getPageInfo = () => {
    switch(pageType) {
      case 'products':
        return { title: 'Products', subtitle: 'Browse electronics, vehicles, furniture and more', button: 'Add Product' };
      case 'properties':
        return { title: 'Properties', subtitle: 'Browse real estate properties for sale', button: 'Add Property' };
      case 'rentals':
        return { title: 'Rentals', subtitle: 'Browse vehicles, properties and more available for rent', button: 'Add Rental' };
      default:
        return { title: 'Properties', subtitle: 'Browse our exclusive collection and place your bids', button: 'Add Product' };
    }
  };
  
  const pageInfo = getPageInfo();
  
  // Extract unique cities from products
  const cities = useMemo(() => {
    const citySet = new Set(products.map(p => p.city).filter(Boolean));
    return Array.from(citySet).sort();
  }, [products]);

  // Initialize Socket.io connection
  useEffect(() => {
    socketRef.current = io('http://localhost:5000', {
      transports: ['websocket', 'polling']
    });

    socketRef.current.on('connect', () => {
      console.log('Connected to live bidding server');
    });

    socketRef.current.on('bidUpdate', (data) => {
      console.log('Live bid update received:', data);
      setProducts(prevProducts => {
        return prevProducts.map(p => {
          if (p._id === data.productId) {
            addNotification({
              message: `New bid of Rs. ${data.currentBid.toLocaleString('en-IN')} on ${p.name} by ${data.highestBidder}`,
              type: 'bid'
            });
            return {
              ...p,
              currentBid: data.currentBid,
              highestBidder: data.highestBidder,
              bidHistory: data.bidHistory || p.bidHistory
            };
          }
          return p;
        });
      });
    });

    socketRef.current.on('productCreated', (newProduct) => {
      console.log('New product added:', newProduct);
      addNotification({
        message: `New auction: ${newProduct.name}`,
        type: 'product'
      });
      setProducts(prev => [newProduct, ...prev]);
    });

    socketRef.current.on('productUpdate', (updatedProduct) => {
      setProducts(prev => prev.map(p => 
        p._id === updatedProduct._id ? updatedProduct : p
      ));
    });

    socketRef.current.on('productDeleted', ({ productId }) => {
      setProducts(prev => prev.filter(p => p._id !== productId));
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      const newTimers = {};
      products.forEach(product => {
        const endTime = new Date(product.endDate).getTime();
        const now = Date.now();
        const diff = endTime - now;
        
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          newTimers[product._id] = { days, hours, minutes, seconds, total: diff };
        } else {
          newTimers[product._id] = { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, ended: true };
        }
      });
      setCountdownTimers(newTimers);
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [products]);

  const addNotification = (notification) => {
    const id = Date.now();
    setLiveNotifications(prev => [...prev, { ...notification, id }]);
    setTimeout(() => {
      setLiveNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(data);
      setUseDemo(false);
      setLoading(false);
    } catch (err) {
      setProducts(demoProducts);
      setUseDemo(true);
      setLoading(false);
    }
  };

  const handleBid = (product) => {
    setSelectedProduct(product);
  };

  const handleDeliveryContact = (product) => {
    setDeliveryProduct(product);
    setShowDeliveryContact(true);
  };

  const handleWithdraw = async (product) => {
    // Ask for bidder name to verify
    const bidderName = prompt('Enter your name to withdraw your bid:');
    if (!bidderName || !bidderName.trim()) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${product._id}/withdraw`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bidder: bidderName }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.message || 'Failed to withdraw bid');
        return;
      }

      const updatedProduct = await response.json();
      const updatedProducts = products.map(p => {
        if (p._id === product._id) {
          return updatedProduct;
        }
        return p;
      });
      setProducts(updatedProducts);
      setSelectedProduct(null);
      alert('Bid withdrawn successfully!');
    } catch (err) {
      // Fallback to local update if backend fails
      const updatedProducts = products.map(p => {
        if (p._id === product._id) {
          const bidHistory = p.bidHistory || p.bids || [];
          if (bidHistory.length > 0) {
            // Find and remove the bid by this bidder
            const newBidHistory = bidHistory.filter(b => b.bidder !== bidderName);
            return {
              ...p,
              bidHistory: newBidHistory,
              bids: newBidHistory,
              currentBid: newBidHistory.length > 0 ? newBidHistory[newBidHistory.length - 1].amount : p.startingPrice,
              highestBidder: newBidHistory.length > 0 ? newBidHistory[newBidHistory.length - 1].bidder : ''
            };
          }
        }
        return p;
      });
      setProducts(updatedProducts);
      setSelectedProduct(null);
      alert('Bid withdrawn successfully! (Local mode)');
    }
  };

  const handleBidSubmit = async (productId, bidData) => {
    try {
      const response = await fetch(`${API_URL}/${productId}/bid`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bidder: bidData.bidder,
          amount: bidData.amount
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to place bid');
      }

      const updatedProduct = await response.json();
      const updatedProducts = products.map(p => {
        if (p._id === productId) {
          return updatedProduct;
        }
        return p;
      });
      setProducts(updatedProducts);
      setSelectedProduct(null);
      alert(`Bid of Rs. ${bidData.amount.toLocaleString('en-IN')} placed successfully!`);
    } catch (err) {
      const updatedProducts = products.map(p => {
        if (p._id === productId) {
          return {
            ...p,
            currentBid: bidData.amount,
            highestBidder: bidData.bidder
          };
        }
        return p;
      });
      setProducts(updatedProducts);
      setSelectedProduct(null);
      alert(`Bid of Rs. ${bidData.amount.toLocaleString('en-IN')} placed successfully! (Local mode)`);
    }
  };

  const handleAddProduct = async (productData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error('Failed to add product');
      }

      const newProduct = await response.json();
      setProducts(prev => [newProduct, ...prev]);
      setShowAddModal(false);
      alert('Item added successfully!');
    } catch (err) {
      // Add locally if backend fails
      const localProduct = {
        ...productData,
        _id: Date.now().toString(),
        bidHistory: [],
        highestBidder: ''
      };
      setProducts(prev => [localProduct, ...prev]);
      setShowAddModal(false);
      alert('Item added successfully! (Local mode)');
    }
  };

  // Filter products based on search and filters
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Page type filtering
      if (pageType === 'products') {
        // Products: Show items for sale (bid), exclude Real Estate
        if (product.listingType === 'rent' || product.category === 'Real Estate') {
          return false;
        }
      } else if (pageType === 'properties') {
        // Properties: Show Real Estate for sale (bid)
        if (product.category !== 'Real Estate' || product.listingType === 'rent') {
          return false;
        }
      } else if (pageType === 'rentals') {
        // Rentals: Show items for rent
        if (product.listingType !== 'rent') {
          return false;
        }
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          (product.city && product.city.toLowerCase().includes(query)) ||
          (product.address && product.address.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      // Listing type filter
      if (listingType !== 'all' && product.listingType !== listingType) {
        return false;
      }

      // City filter
      if (selectedCity !== 'all' && product.city !== selectedCity) {
        return false;
      }

      // Price range filter
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number);
        if (product.currentBid < min || product.currentBid > max) {
          return false;
        }
      }

      return true;
    });
  }, [products, searchQuery, selectedCategory, listingType, priceRange, selectedCity, pageType]);

  if (loading) {
    return (
      <div className="page-header">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '100px' }}>
      <div className="live-notifications">
        {liveNotifications.map(notif => (
          <div key={notif.id} className={`notification ${notif.type}`}>
            🔔 {notif.message}
          </div>
        ))}
      </div>

      <div className="page-header">
        <h1>{pageInfo.title}</h1>
        <p>{pageInfo.subtitle}</p>
        {useDemo && (
          <p style={{ color: '#4ecdc4', marginTop: '10px' }}>
            Showing demo products (MongoDB not connected)
          </p>
        )}
        {!useDemo && (
          <p style={{ color: '#4ecdc4', marginTop: '10px' }}>
            🔴 Live bidding enabled - Updates in real-time
          </p>
        )}
      </div>

      {/* Search and Filters */}
      <SearchFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        listingType={listingType}
        setListingType={setListingType}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        categories={categories}
        cities={cities}
      />

      {/* Results Info */}
      <div className="results-info" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="results-count">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'property' : 'properties'} found
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setViewMode('grid')}
            style={{
              background: viewMode === 'grid' ? '#4ecdc4' : '#f0f0f0',
              color: viewMode === 'grid' ? 'white' : '#333',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            ▦ Grid View
          </button>
          <button 
            onClick={() => setViewMode('map')}
            style={{
              background: viewMode === 'map' ? '#4ecdc4' : '#f0f0f0',
              color: viewMode === 'map' ? 'white' : '#333',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            🗺 Map View
          </button>
          <button 
            className="add-product-btn"
            onClick={() => setShowAddModal(true)}
            style={{
              background: '#4ecdc4',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            + {pageInfo.button}
          </button>
        </div>
      </div>

      {/* Main Content */}
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">N</div>
          <h2>No properties found</h2>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : viewMode === 'map' ? (
        <MapView 
          products={filteredProducts} 
          onProductClick={handleBid}
          selectedProduct={selectedProduct}
        />
      ) : (
        <div className="properties-grid">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product._id} 
              product={product} 
              onBid={handleBid}
              onDeliveryContact={handleDeliveryContact}
              countdown={countdownTimers[product._id]}
            />
          ))}
        </div>
      )}

      {selectedProduct && (
        <Bidding 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)}
          onSubmit={handleBidSubmit}
          onWithdraw={handleWithdraw}
        />
      )}

      {showDeliveryContact && deliveryProduct && (
        <DeliveryContact 
          product={deliveryProduct} 
          onClose={() => {
            setShowDeliveryContact(false);
            setDeliveryProduct(null);
          }}
        />
      )}

      {showAddModal && (
        <AddProduct 
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddProduct}
          pageType={pageType}
        />
      )}
    </div>
  );
}

export default Properties;

