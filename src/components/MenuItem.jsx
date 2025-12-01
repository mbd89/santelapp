import React from 'react';
import './MenuItem.css';

const MenuItem = ({ icon, label, active }) => (
  <div className={`menu-item ${active ? 'active' : ''}`}>
    <div className="menu-icon">{icon}</div>
    <span className="menu-label">{label}</span>
  </div>
);

export default MenuItem;
