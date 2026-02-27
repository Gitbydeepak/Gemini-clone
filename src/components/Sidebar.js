import React from 'react';
import { Menu, Search, FileText, Star, Play, Briefcase, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      {/* Top section with hamburger and search */}
      <div className="sidebar-top">
        <button className="icon-button">
          <Menu size={20} />
        </button>
        <button className="icon-button">
          <Search size={20} />
        </button>
      </div>

      {/* New chat button */}
      <button className="new-chat-button">
        <FileText size={16} />
        <span>New chat</span>
      </button>

      {/* Recent section */}
      <div className="recent-section">
        <h3>Recent</h3>
        <div className="sign-in-box">
          <p>Sign in to start saving your chats</p>
          <p>Once you're signed in, you can access your recent chats here.</p>
          <button className="sign-in-button">Sign in</button>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="bottom-nav">
        <a href="#" className="nav-link">
          <Star size={16} />
          <span>Gemini App</span>
        </a>
        <a href="#" className="nav-link">
          <Play size={16} />
          <span>Subscriptions</span>
        </a>
        <a href="#" className="nav-link">
          <Briefcase size={16} />
          <span>For Business</span>
        </a>
        <a href="#" className="nav-link">
          <Settings size={16} />
          <span>Settings & help</span>
        </a>
      </div>
    </div>
  );
};

export default Sidebar; 