import React from 'react';
import { Plus, Minus } from 'lucide-react';
import './MedicineCard.css';

const MedicineCard = ({image, name, code, price, quantity, isInCart, onAdd, onRemove }) => (
  <div className={`medicine-card ${isInCart ? 'in-cart' : ''}`}>
    <div className="medicine-card-left">
    <img 
  src={image ? image : `https://via.placeholder.com/80x60/4299e1/ffffff?text=${name.substring(0, 3)}`}
  alt={name}
  className="w-20 h-14 object-cover rounded"
/>

      <div>
        <h3>{name}</h3>
        <p>{code}</p>
      </div>
    </div>
    <div className="medicine-card-actions">
      {isInCart ? (
        <>
          <button onClick={onRemove}><Minus /></button>
          <span>{quantity}</span>
          <button onClick={onAdd}><Plus /></button>
        </>
      ) : (
        <>
          <span className="medicine-card-price">{price}</span>
          <button onClick={onAdd}><Plus /></button>
        </>
      )}
    </div>
  </div>
);

export default MedicineCard; 
