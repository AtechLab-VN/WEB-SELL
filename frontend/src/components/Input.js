import React, { useState } from 'react';
import './Input.css';

const Input = ({ 
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  onFocus,
  onBlur,
  disabled = false,
  required = false,
  error = '',
  label = '',
  helperText = '',
  size = 'medium',
  variant = 'default',
  icon,
  iconPosition = 'left',
  className = '',
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e) => {
    setIsFocused(true);
    onFocus && onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur && onBlur(e);
  };

  const sizeClasses = {
    small: 'input-sm',
    medium: 'input-md',
    large: 'input-lg'
  };

  const variantClasses = {
    default: 'input-default',
    filled: 'input-filled',
    outlined: 'input-outlined'
  };

  const inputClasses = [
    'input',
    sizeClasses[size],
    variantClasses[variant],
    error ? 'input-error' : '',
    disabled ? 'input-disabled' : '',
    isFocused ? 'input-focused' : '',
    icon ? 'input-with-icon' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      
      <div className="input-container">
        {icon && iconPosition === 'left' && (
          <div className="input-icon input-icon-left">
            {icon}
          </div>
        )}
        
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          required={required}
          className={inputClasses}
          {...props}
        />
        
        {icon && iconPosition === 'right' && (
          <div className="input-icon input-icon-right">
            {icon}
          </div>
        )}
      </div>
      
      {error && (
        <div className="input-error-message">
          <i className="fas fa-exclamation-circle"></i>
          {error}
        </div>
      )}
      
      {helperText && !error && (
        <div className="input-helper-text">
          {helperText}
        </div>
      )}
    </div>
  );
};

export default Input;
