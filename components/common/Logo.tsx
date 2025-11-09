// The Way (一道) - Logo 组件

import React from 'react';
import { cn } from '@/lib/utils';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  className
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };
  
  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };
  
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {/* Logo 图标 */}
      <div className={cn(
        'bg-accent-blue rounded-lg flex items-center justify-center',
        sizeClasses[size]
      )}>
        <span className="text-white font-bold text-sm">道</span>
      </div>
      
      {/* Logo 文字 */}
      {showText && (
        <span className={cn(
          'font-medium text-soft-black',
          textSizeClasses[size]
        )}>
          The Way
        </span>
      )}
    </div>
  );
};

Logo.displayName = 'Logo';