import React from 'react';
import './Card.css';

const Card = ({ 
  children, 
  className = '', 
  hover = true, 
  shadow = 'medium',
  padding = 'medium',
  borderRadius = 'medium',
  ...props 
}) => {
  const baseClasses = 'card';
  const shadowClasses = {
    none: 'card-shadow-none',
    small: 'card-shadow-small',
    medium: 'card-shadow-medium',
    large: 'card-shadow-large'
  };
  const paddingClasses = {
    none: 'card-padding-none',
    small: 'card-padding-small',
    medium: 'card-padding-medium',
    large: 'card-padding-large'
  };
  const borderRadiusClasses = {
    none: 'card-radius-none',
    small: 'card-radius-small',
    medium: 'card-radius-medium',
    large: 'card-radius-large'
  };

  const cardClasses = [
    baseClasses,
    shadowClasses[shadow],
    paddingClasses[padding],
    borderRadiusClasses[borderRadius],
    hover ? 'card-hover' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
