import React from 'react';

const Card = ({ children, className = '', accentColor = null, padded = true }) => {
  const cardStyle = {
    position: 'relative',
    overflow: 'hidden',
    padding: padded ? '20px' : '0',
  };

  const accentBorderStyle = {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '3px',
    background: accentColor ? `linear-gradient(180deg, ${accentColor} 0%, rgba(255,255,255,0) 100%)` : 'transparent',
    boxShadow: accentColor ? `0 0 10px ${accentColor}` : 'none'
  };

  return (
    <div className={`glass-panel ${className}`} style={cardStyle}>
      {accentColor && <div style={accentBorderStyle}></div>}
      {children}
    </div>
  );
};

export default Card;
