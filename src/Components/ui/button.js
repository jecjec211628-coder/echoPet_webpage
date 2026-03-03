import React from 'react';
import './button.css';

const Button = ({ children, variant = 'primary', onClick, type = 'button' }) => {
  return (
    <button 
      className={`custom-button ${variant}`} 
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;