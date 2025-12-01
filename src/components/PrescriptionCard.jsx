import React from 'react';
import './PrescriptionCard.css';

const PrescriptionCard = ({ image, index }) => (
  <div className="prescription-card">
    <img src={image} alt={`Prescription ${index + 1}`} />
    <p>Ordonnance {index + 1}</p>
  </div>
);

export default PrescriptionCard;
