import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'extruded' | 'inset';
  hover?: boolean;
}

export const Card = ({ 
  className, 
  variant = 'extruded', 
  hover = false, 
  children, 
  ...props 
}: CardProps) => {
  return (
    <div
      className={cn(
        "bg-background p-6 rounded-[32px] transition-all duration-300",
        variant === 'extruded' ? "nm-extruded" : "nm-inset",
        variant === 'extruded' && hover && "nm-extruded-hover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
