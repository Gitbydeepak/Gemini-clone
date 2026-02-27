import React from 'react';
import Sidebar from './component/sidebar/sidebar';
import Main from './component/main/main';
import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <Main />
    </div>
  );
}

export default App; 