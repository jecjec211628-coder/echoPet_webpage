import React from 'react';
import './input.css';

const Input = ({ placeholder, type = 'text', value, onChange }) => {
  return (
    <input 
      className="ui-input" 
      type={type} 
      placeholder={placeholder} 
      value={value} 
      onChange={onChange} 
    />
  );
};

export default Input;