import React from 'react';

const Android = ({ photo, name, price, description, soldout }) => {
  // Determine the color based on the stock status
  const stockColor = soldout === 'Stock Available' ? 'green' : 'red';

  return (
    
    <div className="product-card">
      <img src={photo} alt={name} />
      <h2>{name}</h2>
      <h3>₹{price}</h3>
      <p>{description}</p>
      <p style={{ color: stockColor, fontWeight: 'bold' }}>{soldout}</p>
    </div>
  );
};

export default Android;
