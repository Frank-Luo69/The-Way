// The Way (一道) - 文本域组件

import React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  wrapperClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    label, 
    error, 
    helperText, 
    className, 
    wrapperClassName,
    ...props 
  }, ref) => {
    const wrapperClasses = cn('space-y-1', wrapperClassName);
    
    const textareaClasses = cn(
      'input resize-none',
      error && 'input-error',
      className
    );
    
    return (
      <div className={wrapperClasses}>
        {label && (
          <label className="text-sm font-medium text-soft-black">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <textarea
          ref={ref}
          className={textareaClasses}
          {...props}
        />
        
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
        
        {helperText && !error && (
          <p className="text-sm text-text-secondary">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';