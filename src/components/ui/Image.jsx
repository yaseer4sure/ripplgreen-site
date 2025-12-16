import React from 'react';

const Image = ({ src, alt, className, fallbackSrc = "/placeholder.png", ...props }) => {
  const handleError = (e) => {
    if (fallbackSrc && e.target.src !== fallbackSrc) {
      e.target.src = fallbackSrc;
    }
  };

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      onError={handleError}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
};

export default Image;