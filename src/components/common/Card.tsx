import React from 'react';
import './Card.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  bordered?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = true,
  bordered = true,
  padding = 'md',
  onClick
}) => {
  return (
    <div
      className={`ui-card ${hoverable ? 'hoverable' : ''} ${bordered ? 'bordered' : ''} padding-${padding} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
