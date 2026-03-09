# DealHub - Bidding & Deals Platform

A full-stack bidding and deals platform built with React (frontend) and Node.js/Express (backend).

## Features

- Real-time bidding system
- Multiple product categories (Electronics, Vehicles, Real Estate, Furniture, Other)
- Product management (add, view, bid)
- Bid history tracking
- Beautiful responsive UI

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

## Installation

1. Navigate to the project directory:
   ```bash
   cd dealhub
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Running the Application

### Option 1: Run both backend and frontend together

From the dealhub root directory:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

### Option 2: Run separately

**Terminal 1 - Backend:**
```bash
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## MongoDB Setup

The application uses MongoDB. Make sure MongoDB is running locally on port 27017, or update the connection string in `backend/server.js` to use MongoDB Atlas.

## Project Structure

```
dealhub/
├── backend/
│   ├── server.js          # Express server entry point
│   ├── models/
│   │   └── Product.js     # Mongoose product model
│   └── routes/
│       └── productRoutes.js # API routes
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── index.js       # React entry point
│   │   ├── App.js         # Main App component
│   │   ├── App.css        # Global styles
│   │   ├── components/
│   │   │   ├── Navbar.js      # Navigation
│   │   │   ├── ProductCard.js # Product display
│   │   │   └── Bidding.js     # Bidding modal
│   │   └── pages/
│   │       ├── Home.js        # Home page
│   │       └── Properties.js  # Products page
│   └── package.json
└── package.json           # Root package.json
```

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `POST /api/products/:id/bid` - Place a bid
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Usage

1. Start the application
2. Navigate to http://localhost:3000
3. Browse the home page and click "Browse Properties"
4. Add new products using the "+ Add Product" button
5. Place bids on products you're interested in

