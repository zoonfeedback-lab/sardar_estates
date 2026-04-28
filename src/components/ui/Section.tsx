import React from 'react';
import { cn } from './Button';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClass?: string;
  darker?: boolean;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, containerClass, darker = false, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          'relative w-full py-24 lg:py-32 overflow-hidden',
          darker ? 'bg-sardar-black' : 'bg-sardar-navy/20',
          className
        )}
        {...props}
      >
        <div className={cn('container mx-auto px-6 md:px-12', containerClass)}>
          {children}
        </div>
      </section>
    );
  }
);
Section.displayName = 'Section';
