import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-all duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sardar-glow',
          'disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-white text-sardar-black hover:bg-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.2)]': variant === 'primary',
            'bg-sardar-navy text-white hover:bg-sardar-navy-light shadow-[0_0_20px_var(--color-sardar-glow)]': variant === 'secondary',
            'border border-sardar-gray/30 bg-transparent text-white hover:bg-white/5': variant === 'outline',
            'h-9 px-4 text-sm': size === 'sm',
            'h-11 px-8 text-base': size === 'md',
            'h-14 px-10 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
