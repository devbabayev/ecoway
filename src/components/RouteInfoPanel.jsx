import React from 'react';
import { Leaf, Clock, MapPin, Gauge, X } from 'lucide-react';
import './RouteInfoPanel.css';

const RouteInfoPanel = ({ destination, routeData, isNavigating, setIsNavigating }) => {
  const getArrivalTime = (mins) => {
    if (!mins) return '--:--';
    const arrival = new Date(Date.now() + mins * 60000);
    return arrival.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Navigating Layout
  if (isNavigating) {
    return (
      <div className="bottom-sheet-container animate-slide-up">
        <div className="bottom-sheet nav-active-sheet">
          <div className="nav-info">
            <h2 className="eta-large text-gradient">{routeData ? routeData.durationMins : '--'} min</h2>
            <div className="distance-small">
              {routeData ? `${routeData.distanceKm} km` : ''} • {getArrivalTime(routeData?.durationMins)}
            </div>
            <div className="dest-small">To: {destination.label.split(',')[0]}</div>
          </div>
          <button className="glass-button exit-btn" onClick={() => setIsNavigating(false)}>
            <X size={28} color="#ef4444" />
          </button>
        </div>
      </div>
    );
  }

  // Overview Layout
  return (
    <div className="bottom-sheet-container animate-slide-up">
      <div className="bottom-sheet">
        <div className="drag-handle"></div>
        
        <div className="route-header">
          <div className="route-title">
            <h2>{destination ? `To: ${destination.label.split(',')[0]}` : 'Set Destination'}</h2>
            {destination && <span className="route-subtitle">{destination.label.substring(0, 35)}...</span>}
            {!destination && <span className="route-subtitle">Search for a place</span>}
          </div>
          {destination && (
            <div className="route-eta">
              <h3>{routeData ? routeData.durationMins : '--'} min</h3>
              <span>{getArrivalTime(routeData?.durationMins)}</span>
            </div>
          )}
        </div>

        {destination && (
          <div className="route-stats">
            <div className="stat-card stat-fast">
              <Clock size={20} className="stat-icon" />
              <div className="stat-info">
                <span className="stat-value">Fastest</span>
                <span className="stat-label">
                  {routeData ? `${routeData.distanceKm} km` : 'Calculating...'}
                </span>
              </div>
            </div>
            <div className="stat-card stat-eco active">
              <Leaf size={20} className="stat-icon eco-icon" />
              <div className="stat-info">
                <span className="stat-value">Eco-Friendly</span>
                <span className="stat-label">
                  {routeData ? `${(routeData.distanceKm * 1.05).toFixed(1)} km • -12% CO2` : '...'}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="action-row">
          <button 
            className={`go-button ${destination ? 'primary-button' : 'glass-button'}`} 
            disabled={!destination}
            onClick={() => setIsNavigating(true)}
          >
            {destination ? "Let's Go" : "Waiting for address..."}
            {destination && <Gauge size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RouteInfoPanel;
