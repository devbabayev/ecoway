import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, ZoomControl, Polyline, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const glowingDotStr = `<div class="user-location-glow"></div>`;
const userIcon = L.divIcon({
  className: 'custom-user-marker',
  html: glowingDotStr,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const destDotStr = `<div class="dest-location-glow"></div>`;
const destIcon = L.divIcon({
  className: 'custom-dest-marker',
  html: destDotStr,
  iconSize: [24, 24],
  iconAnchor: [12, 24] 
});

const RecenterAutomatically = ({ bounds, lat, lng, isNavigating }) => {
  const map = useMap();
  useEffect(() => {
    if (isNavigating && lat && lng) {
      // Zoom rigidly onto the user
      map.flyTo([lat, lng], 17, { animate: true, duration: 1.0 });
    } else if (bounds && bounds.length > 0) {
      // Fit to route bounding box
      map.fitBounds(bounds, { padding: [50, 50], animate: true, duration: 1.5 });
    } else if (lat && lng) {
      // Just fly to user location or point
      map.flyTo([lat, lng], 15, { animate: true, duration: 1.5 });
    }
  }, [lat, lng, bounds, map, isNavigating]);
  return null;
};

const MapBackground = ({ destination, setRouteData, isNavigating }) => {
  // Default Baku center fallback if Geo fails
  const [currentLoc, setCurrentLoc] = useState([40.3953, 49.8822]);
  
  // Dynamic Route populated from OSRM
  const [dynamicRoute, setDynamicRoute] = useState([]);
  
  const [routeConfig] = useState({
    color: '#3b82f6', 
    weight: 6,
    opacity: 0.8,
  });

  // 1. Real live movement hook via Geolocation API
  useEffect(() => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by your browser.");
      return;
    }

    const success = (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      setCurrentLoc([lat, lon]);
    };

    const error = (err) => {
      console.warn('ERROR(' + err.code + '): ' + err.message);
    };

    const options = {
      enableHighAccuracy: true,
      maximumAge: 10000,
      timeout: 5000
    };

    navigator.geolocation.getCurrentPosition(success, error, options);
    const watchId = navigator.geolocation.watchPosition(success, error, options);

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // 2. Fetch Active Route Path between User & Destination from OSRM API
  useEffect(() => {
    if (currentLoc && currentLoc[0] && destination && destination.lat) {
      const getRoute = async () => {
        try {
          const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${currentLoc[1]},${currentLoc[0]};${destination.lon},${destination.lat}?overview=full&geometries=geojson`);
          const data = await res.json();
          if (data.routes && data.routes.length > 0) {
            const route = data.routes[0];
            const pathCoords = route.geometry.coordinates.map(c => [c[1], c[0]]);
            
            setDynamicRoute(pathCoords);
            
            if (setRouteData) {
              setRouteData({
                distanceKm: (route.distance / 1000).toFixed(1),
                durationMins: Math.ceil(route.duration / 60)
              });
            }
          }
        } catch (error) {
          console.error("Error fetching route from OSRM", error);
        }
      };
      getRoute();
    } else {
      setDynamicRoute([]);
      if (setRouteData) setRouteData(null);
    }
  }, [currentLoc, destination, setRouteData]);

  const bounds = dynamicRoute.length > 0 ? dynamicRoute : null;

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
      <MapContainer 
        center={currentLoc} 
        zoom={14} 
        zoomControl={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <ZoomControl position="bottomright" />
        
        {/* Draw the Real Route! */}
        {dynamicRoute.length > 0 && <Polyline pathOptions={routeConfig} positions={dynamicRoute} />}
        
        {/* User Location */}
        <Marker position={currentLoc} icon={userIcon} />

        {/* Destination Location */}
        {destination && (
          <Marker position={[destination.lat, destination.lon]} icon={destIcon} />
        )}
        
        {/* Camera focuses on Route or user */}
        <RecenterAutomatically 
          bounds={!isNavigating ? bounds : null} 
          lat={isNavigating ? currentLoc[0] : (destination ? destination.lat : currentLoc[0])} 
          lng={isNavigating ? currentLoc[1] : (destination ? destination.lon : currentLoc[1])} 
          isNavigating={isNavigating}
        />
      </MapContainer>
    </div>
  );
};

export default MapBackground;
