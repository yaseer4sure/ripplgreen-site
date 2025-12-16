import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`rounded-lg shadow-sm border border-gray-100 overflow-hidden ${className}`}>
      {children}
    </div>
  );
};

export default Card;