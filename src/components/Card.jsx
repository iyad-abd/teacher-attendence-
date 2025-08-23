import React from 'react';

const Card = ({ children, className = '', padding = 'p-6' }) => {
  return (
    <div className={`card ${className}`} style={{ padding }}>
      {children}
    </div>
  );
};

export default Card;
