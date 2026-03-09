import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with React
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapView({ products, onProductClick, selectedProduct }) {
  // Default center (India)
  const defaultCenter = [20.5937, 78.9629];
  const defaultZoom = 5;

  // Calculate center based on products with location
  const getMapCenter = () => {
    const productsWithLocation = products.filter(
      p => p.latitude && p.longitude
    );
    
    if (productsWithLocation.length === 0) {
      return defaultCenter;
    }

    // Calculate average center
    const avgLat = productsWithLocation.reduce((sum, p) => sum + p.latitude, 0) / productsWithLocation.length;
    const avgLng = productsWithLocation.reduce((sum, p) => sum + p.longitude, 0) / productsWithLocation.length;
    
    return [avgLat, avgLng];
  };

  // Filter products with valid location
  const productsWithLocation = products.filter(
    p => p.latitude && p.longitude && !isNaN(p.latitude) && !isNaN(p.longitude)
  );

  return (
    <div className="map-view-container" style={{ height: '600px', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
      <MapContainer 
        center={getMapCenter()} 
        zoom={defaultZoom} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {productsWithLocation.map((product) => (
          <Marker 
            key={product._id} 
            position={[product.latitude, product.longitude]}
            eventHandlers={{
              click: () => {
                if (onProductClick) {
                  onProductClick(product);
                }
              },
            }}
          >
            <Popup>
              <div style={{ minWidth: '200px' }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px' }}>{product.name}</h4>
                <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#666' }}>
                  {product.address}, {product.city}
                </p>
                <p style={{ margin: '0', fontSize: '16px', fontWeight: 'bold', color: '#4ecdc4' }}>
                  Rs. {product.currentBid?.toLocaleString('en-IN') || product.startingPrice.toLocaleString('en-IN')}
                  {product.listingType === 'rent' && <span style={{ fontSize: '12px', fontWeight: 'normal' }}>/month</span>}
                </p>
                <button 
                  onClick={() => onProductClick && onProductClick(product)}
                  style={{
                    marginTop: '8px',
                    padding: '6px 12px',
                    background: '#4ecdc4',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    width: '100%'
                  }}
                >
                  {product.listingType === 'rent' ? 'Rent Now' : 'Place Bid'}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;

