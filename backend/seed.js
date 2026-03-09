const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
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
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'John D.',
    bidHistory: [
      { bidder: 'Alice M.', amount: 55000, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { bidder: 'Bob K.', amount: 60000, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
      { bidder: 'John D.', amount: 65000, timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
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
    endDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'Sarah K.',
    bidHistory: [
      { bidder: 'DevPro', amount: 155000, timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000) },
      { bidder: 'TechGuru', amount: 165000, timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000) },
      { bidder: 'Sarah K.', amount: 175000, timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'Emma W.',
    bidHistory: [
      { bidder: 'LuxuryBuyer', amount: 280000, timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      { bidder: 'Emma W.', amount: 350000, timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'Lisa M.',
    bidHistory: [
      { bidder: 'HomeDecor', amount: 105000, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
      { bidder: 'FurnitureHub', amount: 115000, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
      { bidder: 'Lisa M.', amount: 120000, timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'Gamer123',
    bidHistory: [
      { bidder: 'PCMaster', amount: 215000, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
      { bidder: 'TechGamer', amount: 225000, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { bidder: 'Gamer123', amount: 235000, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'TechCorp',
    bidHistory: [
      { bidder: 'StartupHub', amount: 85000, timestamp: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
      { bidder: 'BusinessOwner', amount: 92000, timestamp: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000) },
      { bidder: 'TechCorp', amount: 100000, timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'Rahul S.',
    bidHistory: [
      { bidder: 'Commuter01', amount: 27000, timestamp: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000) },
      { bidder: 'Rahul S.', amount: 32000, timestamp: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'Vipul K.',
    bidHistory: [
      { bidder: 'RealEstateKing', amount: 160000, timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) },
      { bidder: 'Vipul K.', amount: 180000, timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) }
    ]
  },
  {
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
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    status: 'active',
    highestBidder: 'FamilyTravels',
    bidHistory: [
      { bidder: 'FamilyTravels', amount: 42000, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) }
    ]
  }
];

mongoose.connect('mongodb://localhost:27017/dealhub', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log('Connected to MongoDB');
  
  // Clear existing products
  await Product.deleteMany({});
  console.log('Cleared existing products');
  
  // Insert new products
  const insertedProducts = await Product.insertMany(products);
  console.log(`Added ${insertedProducts.length} products to database!`);
  
  mongoose.disconnect();
  console.log('Disconnected from MongoDB');
})
.catch(err => {
  console.error('Error:', err.message);
  mongoose.disconnect();
});

