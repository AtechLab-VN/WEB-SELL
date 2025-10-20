import React from 'react';
import './Badge.css';

const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'medium', 
  rounded = true,
  className = '',
  ...props 
}) => {
  const baseClasses = 'badge';
  const variantClasses = {
    default: 'badge-default',
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    light: 'badge-light',
    dark: 'badge-dark'
  };
  const sizeClasses = {
    small: 'badge-sm',
    medium: 'badge-md',
    large: 'badge-lg'
  };

  const badgeClasses = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    rounded ? 'badge-rounded' : 'badge-square',
    className
  ].filter(Boolean).join(' ');

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  );
};

export default Badge;
