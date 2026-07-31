'use client';

import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search assets (e.g. Hero, Buttons...)...',
}) => {
  return (
    <div className="relative w-full max-w-xl group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-primary transition-colors">
        <Search className="w-5 h-5" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-11 pr-16 py-3.5 bg-gray-900/50 hover:bg-gray-900/80 border border-white/5 focus:border-brand-primary/50 text-white placeholder-gray-500 text-sm rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary/10 transition-all duration-300 shadow-inner"
      />
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
        <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-semibold text-gray-500 bg-gray-950 border border-white/10 rounded-lg shadow-sm">
          <span>⌘</span><span>K</span>
        </kbd>
      </div>
    </div>
  );
};
export default SearchBar;
