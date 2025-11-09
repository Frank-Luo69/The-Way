// The Way (一道) - 卡片组件

import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ 
    title, 
    subtitle, 
    footer, 
    children, 
    className, 
    hoverable = false,
    padding = 'md',
    ...props 
  }, ref) => {
    const paddingClasses = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8'
    };
    
    const cardClasses = cn(
      'card',
      hoverable && 'card-hover',
      paddingClasses[padding],
      className
    );
    
    return (
      <div
        ref={ref}
        className={cardClasses}
        {...props}
      >
        {(title || subtitle) && (
          <div className="mb-4">
            {title && (
              <h3 className="text-lg font-medium text-soft-black">{title}</h3>
            )}
            {subtitle && (
              <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
            )}
          </div>
        )}
        
        <div>{children}</div>
        
        {footer && (
          <div className="mt-4 pt-4 border-t border-border-light">
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = 'Card';