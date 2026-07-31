import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'gray';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider transition-all duration-300';
  
  const variants = {
    primary: 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.1)]',
    secondary: 'bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/20 shadow-[0_0_15px_rgba(var(--brand-secondary-rgb),0.1)]',
    accent: 'bg-brand-accent/10 text-brand-accent border border-brand-accent/20 shadow-[0_0_15px_rgba(var(--brand-accent-rgb),0.1)]',
    gray: 'bg-white/5 text-gray-400 border border-white/10',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[9px]',
    md: 'px-3 py-1 text-[10px]',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
};
export default Badge;
