import React, { useState } from 'react';
import './main.css';
import { assets } from '../../assets/assets';

const suggestionPrompts = [
  {
    id: 1,
    text: 'Suggest beautiful places to see on an upcoming road trip',
    icon: assets.compass_icon,
  },
  {
    id: 2,
    text: 'Briefly summarize this concept: urban planning',
    icon: assets.bulb_icon,
  },
  {
    id: 3,
    text: 'Brainstorm team bonding activities for our work retreat',
    icon: assets.gallery_icon,
  },
  {
    id: 4,
    text: 'Improve the readability of the following code',
    icon: assets.code_icon,
  },
];

const Main = () => {
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', inputValue);
  };

  return (
    <div className="main-content">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <h1 className="gemini-title">Gemini</h1>
        </div>
        <div className="header-right">
          <img
            src={assets.user_icon}
            alt="User avatar"
            className="user-avatar"
          />
        </div>
      </div>

      {/* Center content */}
      <div className="main-body">
        <div className="welcome-content">
          <div className="welcome-text">
            <h1 className="welcome-title">
              <span className="hello-text">Hello,</span>
              <span className="dev-text"> Dev.</span>
            </h1>
            <p className="welcome-subtitle">How can I help you today?</p>
          </div>

          <div className="suggestion-grid">
            {suggestionPrompts.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                className="suggestion-card"
                onClick={() => setInputValue(prompt.text)}
              >
                <p className="suggestion-text">{prompt.text}</p>
                <div className="suggestion-icon">
                  <img src={prompt.icon} alt="" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input section */}
      <div className="input-section">
        <form onSubmit={handleSubmit} className="input-form">
          <div className="input-container">
            <button type="button" className="input-icon-button">
              <img src={assets.plus_icon} alt="New chat" />
            </button>
            <input
              type="text"
              placeholder="Enter a prompt here"
              value={inputValue}
              onChange={handleInputChange}
              className="gemini-input"
            />
            <div className="input-actions">
              <button type="button" className="input-icon-button">
                <img src={assets.gallery_icon} alt="Upload" />
              </button>
              <button type="button" className="input-icon-button">
                <img src={assets.mic_icon} alt="Voice input" />
              </button>
              <button type="submit" className="send-button">
                <img src={assets.send_icon} alt="Send" />
              </button>
            </div>
          </div>
        </form>

        <div className="footer-text">
          <p>
            Gemini may display inaccurate info, including about people, so
            double-check its responses. Your privacy and Gemini Apps.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;