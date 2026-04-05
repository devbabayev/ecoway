import React from 'react';
import { Bot } from 'lucide-react';
import './NavigationControls.css';

const NavigationControls = ({ toggleChatbot }) => {
  return (
    <div className="nav-controls-container">
      {/* CityBrain AI Bot integration */}
      <button 
        className="glass-button control-btn bot-pulse" 
        onClick={toggleChatbot} 
        style={{marginTop: '10px', background: 'rgba(168, 85, 247, 0.2)', borderColor: 'rgba(168, 85, 247, 0.4)'}}
      >
        <Bot size={22} color="#d8b4fe" />
      </button>
    </div>
  );
};

export default NavigationControls;
