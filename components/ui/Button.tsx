'use client';

import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', isLoading, children, className, disabled, ...props }, ref) => {
    const baseStyles = 'px-12 py-4 text-[11px] tracking-[0.2em] font-medium transition-all disabled:opacity-50';

    const variants = {
      primary: 'bg-accent-gold text-dark-primary hover:bg-accent-gold/90',
      secondary: 'border border-accent-gold text-accent-gold hover:bg-accent-gold/10',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? 'SENDING...' : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
