import React from 'react';

export const Card = ({ children, className = "" }) => {
  return (
    // Memakai class .glass-card bawaan mocha.css Anda
    <div className={`glass-card p-6 ${className}`}>
      {children}
    </div>
  );
};