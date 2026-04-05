import React, { useState, useEffect } from 'react';
import { FastForward } from 'lucide-react';
import './SmartSpeedAdvisor.css';

const SmartSpeedAdvisor = () => {
  const [recommendedSpeed, setRecommendedSpeed] = useState(45);

  // Simulate calculating optimal green light speed based on traffic logic
  useEffect(() => {
    const interval = setInterval(() => {
      const speeds = [40, 45, 50, 55];
      const randomSpeed = speeds[Math.floor(Math.random() * speeds.length)];
      setRecommendedSpeed(randomSpeed);
    }, 15000); // changes every 15 seconds for demonstration
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="smart-speed-widget animate-fade-in">
      <div className="widget-header">
        <FastForward size={14} className="green-wave-icon" />
        <span>Green Wave Advisor</span>
      </div>
      
      <div className="speed-display">
        <span className="speed-val">{recommendedSpeed}</span>
        <span className="speed-unit">km/h</span>
      </div>
      
      <div className="widget-footer">
        <div className="traffic-light-indicator green"></div>
        <span>Maintain to catch Green</span>
      </div>
    </div>
  );
};

export default SmartSpeedAdvisor;
