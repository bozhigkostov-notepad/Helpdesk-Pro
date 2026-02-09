
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outline' | 'dot';
  colorClass?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  className = '', 
  variant = 'default',
  colorClass = 'bg-gray-100 text-gray-800'
}) => {
  const baseClasses = "px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors";
  
  if (variant === 'dot') {
    return (
      <div className={`flex items-center gap-1.5 ${className}`}>
        <span className={`h-2 w-2 rounded-full ${colorClass.split(' ')[0]}`}></span>
        <span className="text-xs font-medium">{children}</span>
      </div>
    );
  }

  return (
    <span className={`${baseClasses} ${colorClass} ${className}`}>
      {children}
    </span>
  );
};
