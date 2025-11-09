// The Way (一道) - 加载组件

import React from 'react';
import { cn } from '@/lib/utils';

export interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
  type?: 'spinner' | 'dots' | 'bars';
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  text,
  className,
  type = 'spinner'
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };
  
  const renderLoading = () => {
    switch (type) {
      case 'spinner':
        return (
          <div className={cn('loading-spinner', sizeClasses[size], className)} />
        );
      
      case 'dots':
        return (
          <div className={cn('loading-dots', className)}>
            <div className={cn('loading-dot', size === 'sm' ? 'w-1 h-1' : size === 'md' ? 'w-2 h-2' : 'w-3 h-3')} />
            <div className={cn('loading-dot', size === 'sm' ? 'w-1 h-1' : size === 'md' ? 'w-2 h-2' : 'w-3 h-3')} />
            <div className={cn('loading-dot', size === 'sm' ? 'w-1 h-1' : size === 'md' ? 'w-2 h-2' : 'w-3 h-3')} />
          </div>
        );
      
      case 'bars':
        return (
          <div className={cn('flex space-x-1', className)}>
            <div className={cn('w-1 bg-accent-blue animate-pulse', size === 'sm' ? 'h-3' : size === 'md' ? 'h-4' : 'h-6')} />
            <div className={cn('w-1 bg-accent-blue animate-pulse', size === 'sm' ? 'h-3' : size === 'md' ? 'h-4' : 'h-6')} style={{ animationDelay: '0.1s' }} />
            <div className={cn('w-1 bg-accent-blue animate-pulse', size === 'sm' ? 'h-3' : size === 'md' ? 'h-4' : 'h-6')} style={{ animationDelay: '0.2s' }} />
          </div>
        );
      
      default:
        return null;
    }
  };
  
  return (
    <div className="flex items-center justify-center space-x-2">
      {renderLoading()}
      {text && (
        <span className={cn(
          'text-text-secondary',
          size === 'sm' && 'text-sm',
          size === 'lg' && 'text-lg'
        )}>
          {text}
        </span>
      )}
    </div>
  );
};

// 页面加载组件
export interface PageLoadingProps {
  message?: string;
  className?: string;
}

export const PageLoading: React.FC<PageLoadingProps> = ({ 
  message = '加载中...', 
  className 
}) => {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center min-h-96',
      className
    )}>
      <Loading size="lg" />
      <p className="mt-4 text-text-secondary">{message}</p>
    </div>
  );
};

// 骨架屏组件
export interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  circle?: boolean;
  lines?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  width,
  height,
  circle = false,
  lines = 1
}) => {
  const skeletonClasses = cn(
    'bg-gray-200 animate-pulse',
    circle ? 'rounded-full' : 'rounded',
    className
  );
  
  const style: React.CSSProperties = {};
  if (width) style.width = width;
  if (height) style.height = height;
  
  if (lines > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={skeletonClasses}
            style={{
              ...style,
              width: i === lines - 1 ? '75%' : style.width
            }}
          />
        ))}
      </div>
    );
  }
  
  return (
    <div
      className={skeletonClasses}
      style={style}
    />
  );
};

Loading.displayName = 'Loading';
PageLoading.displayName = 'PageLoading';
Skeleton.displayName = 'Skeleton';