'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 active:scale-[0.98] cursor-pointer focus:outline-none';
  
  const variants = {
    primary: 'bg-brand-primary hover:bg-brand-primary-hover text-white shadow-glow-primary hover:shadow-[0_0_25px_rgba(var(--brand-primary-rgb),0.35)]',
    secondary: 'bg-brand-secondary hover:bg-brand-secondary-hover text-white shadow-glow-secondary hover:shadow-[0_0_25px_rgba(var(--brand-secondary-rgb),0.35)]',
    accent: 'bg-brand-accent hover:bg-brand-accent-hover text-white shadow-glow-accent hover:shadow-[0_0_25px_rgba(var(--brand-accent-rgb),0.35)]',
    outline: 'border border-white/10 hover:border-brand-primary hover:text-brand-primary text-gray-300 hover:bg-brand-primary/5',
    glass: 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 backdrop-blur-md',
    ghost: 'text-gray-400 hover:text-white hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
export default Button;
