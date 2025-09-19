import React from 'react';

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'bg-white rounded-lg';
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-card border border-surface'
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;