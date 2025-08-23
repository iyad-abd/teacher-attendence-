import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  className = '',
  disabled = false 
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary': return 'btn btn-primary';
      case 'secondary': return 'btn btn-secondary';
      case 'success': return 'btn btn-success';
      case 'danger': return 'btn btn-danger';
      default: return 'btn btn-primary';
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case 'small': return 'btn-small';
      case 'medium': return 'btn-medium';
      case 'large': return 'btn-large';
      default: return 'btn-medium';
    }
  };

  const classes = `${getVariantClass()} ${getSizeClass()} ${className}`;
  
  return (
    <button 
      className={classes} 
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
