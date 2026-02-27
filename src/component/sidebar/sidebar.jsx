import React, { useState } from 'react';
import './sidebar.css';
import { assets } from '../../assets/assets';

const Sidebar = () => {
  const [expanded, setExpanded] = useState(false);

  const toggleSidebar = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div className={`TOP_ssidebar ${expanded ? 'expanded' : 'collapsed'}`}>
      <div className="sidebar-top">
        <button
          className="icon-button menu-button"
          aria-label="Toggle sidebar"
          onClick={toggleSidebar}
        >
          <img src={assets.menu_icon} alt="Menu" />
        </button>
      </div>

      <div className="sidebar-middle">
        <button
          className={`plus-button ${expanded ? 'plus-expanded' : ''}`}
          aria-label="New chat"
        >
          <img src={assets.plus_icon} alt="New chat" />
          {expanded && <span className="plus-label">New Chat</span>}
        </button>
        {expanded && <p className="sidebar-section-label">Recent</p>}
      </div>

      <div className="sidebar-bottom">
        <button className="icon-button bottom-item" aria-label="Help">
          <img src={assets.question_icon} alt="Help" />
          {expanded && <span className="bottom-label">Help</span>}
        </button>
        <button className="icon-button bottom-item" aria-label="History">
          <img src={assets.history_icon} alt="History" />
          {expanded && <span className="bottom-label">Activity</span>}
        </button>
        <button className="icon-button bottom-item" aria-label="Settings">
          <img src={assets.setting_icon} alt="Settings" />
          {expanded && <span className="bottom-label">Settings</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar; 