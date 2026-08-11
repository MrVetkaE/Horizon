import React from 'react';
import './Container.css';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'normal' | 'narrow' | 'wide';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  size = 'normal'
}) => {
  return (
    <div className={`app-container size-${size} ${className}`}>
      {children}
    </div>
  );
};
