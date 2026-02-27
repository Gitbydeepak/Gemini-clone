import React, { useState } from 'react';
import { ChevronDown, Plus, Mic } from 'lucide-react';
import './MainContent.css';

const MainContent = () => {
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Submitted:', inputValue);
  };

  return (
    <div className="main-content">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <h1 className="gemini-title">Gemini</h1>
          <button className="model-selector">
            <span>2.5 Flash</span>
            <ChevronDown size={16} />
          </button>
        </div>
        <div className="header-right">
          <a href="#" className="about-link">About Gemini</a>
        </div>
      </div>

      {/* Main welcome content */}
      <div className="welcome-content">
        <div className="welcome-text">
          <h2>Meet Gemini,</h2>
          <h2>your personal AI assistant</h2>
        </div>
      </div>

      {/* Input section */}
      <div className="input-section">
        <form onSubmit={handleSubmit} className="input-form">
          <div className="input-container">
            <button type="button" className="input-icon-button">
              <Plus size={20} />
            </button>
            <input
              type="text"
              placeholder="Ask Gemini"
              value={inputValue}
              onChange={handleInputChange}
              className="gemini-input"
            />
            <button type="button" className="input-icon-button">
              <Mic size={20} />
            </button>
          </div>
        </form>
        
        {/* Footer text */}
        <div className="footer-text">
          <p>Google Terms and the Google Privacy Policy apply. Gemini can make mistakes, so double-check it.</p>
        </div>
      </div>
    </div>
  );
};

export default MainContent; 