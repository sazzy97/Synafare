'use client';

import React from 'react';

interface CategoryChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  label,
  active,
  onClick,
  count,
}) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all duration-300 flex items-center gap-2 cursor-pointer ${
        active
          ? 'bg-brand-primary/10 text-brand-primary border-brand-primary/30 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.1)]'
          : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10 hover:text-gray-200 hover:bg-white/10'
      }`}
    >
      {label}
      {count !== undefined && (
        <span
          className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-md text-[10px] ${
            active ? 'bg-brand-primary/20 text-brand-primary' : 'bg-gray-950 text-gray-500'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};
export default CategoryChip;
