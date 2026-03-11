'use client';

import { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className={className}>
        <label className="block text-[10px] tracking-[0.15em] text-light-primary/50 mb-2.5">
          {label.toUpperCase()}
        </label>
        <input
          ref={ref}
          className={`
            w-full bg-light-primary/5 border px-5 py-4 text-sm text-light-primary
            placeholder:text-light-primary/30 outline-none transition-all
            ${error
              ? 'border-red-500'
              : 'border-accent-gold/30 focus:border-accent-gold focus:shadow-[0_0_10px_rgba(196,167,125,0.2)]'
            }
          `}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
