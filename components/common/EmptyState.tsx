// The Way (一道) - 空状态组件

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionText,
  onAction,
  className
}) => {
  return (
    <div className={cn('text-center py-16', className)}>
      {icon && (
        <div className="text-6xl mb-4 text-text-secondary">
          {icon}
        </div>
      )}
      
      <h3 className="text-xl font-medium text-soft-black mb-2">
        {title}
      </h3>
      
      {description && (
        <p className="text-text-secondary mb-6 max-w-md mx-auto">
          {description}
        </p>
      )}
      
      {actionText && onAction && (
        <Button onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

EmptyState.displayName = 'EmptyState';