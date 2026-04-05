import React, { useState } from 'react';
import MapBackground from './components/MapBackground';
import FloatingSearchBar from './components/FloatingSearchBar';
import RouteInfoPanel from './components/RouteInfoPanel';
import SmartSpeedAdvisor from './components/SmartSpeedAdvisor';
import AIChatbot from './components/AIChatbot';
import './App.css';

function App() {
  const [destination, setDestination] = useState(null);
  const [routeData, setRouteData] = useState(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <div className="app-wrapper">
      <div className="mobile-frame">
        <MapBackground 
          destination={destination} 
          setRouteData={setRouteData} 
          isNavigating={isNavigating}
        />
        {!isNavigating && <FloatingSearchBar setDestination={setDestination} toggleChatbot={() => setIsChatbotOpen(true)} />}
        {isNavigating && <SmartSpeedAdvisor />}
        <RouteInfoPanel 
          destination={destination} 
          routeData={routeData} 
          isNavigating={isNavigating}
          setIsNavigating={setIsNavigating}
        />
        
        {/* Chatbot Overlay Layer */}
        <AIChatbot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />
      </div>
    </div>
  );
}

export default App;
