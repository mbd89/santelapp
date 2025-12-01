import React from 'react';
import { Eye, Download, Play } from 'lucide-react';
import './OrderCard.css';

const OrderCard = ({ name, time, image, isSelected, onClick }) => (
  <div 
    className={`order-card ${isSelected ? 'selected' : ''}`}
    onClick={onClick}
  >
    <div className="order-card-left">
      <img src={image} alt={name} />
      <span>{name}</span>
    </div>
    <div className="order-card-right">
      <Eye />
      <Download />
      <Play />
      <span className="order-card-time">{time}</span>
    </div>
  </div>
);

export default OrderCard;
