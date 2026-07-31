'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { UIAsset } from '@/data/assetsData';
import { AssetPreviewRenderer } from '@/components/AssetPreviewRenderer';

interface AssetCardProps {
  asset: UIAsset;
}

// Price display helper — simulate a price from popularity
const getAssetPrice = (asset: UIAsset): string => {
  if (asset.type === 'Free') return 'Free';
  // Derive a plausible price from the id for consistency
  const seed = asset.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const prices = [29, 39, 49, 55, 59, 69, 79, 89];
  return `$${prices[seed % prices.length]}`;
};

export const AssetCard: React.FC<AssetCardProps> = ({ asset }) => {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const favorites = JSON.parse(localStorage.getItem('pk-favorites') || '[]');
      setIsFavorited(favorites.includes(asset.id));
    }
  }, [asset.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      const favorites = JSON.parse(localStorage.getItem('pk-favorites') || '[]');
      const updated = isFavorited
        ? favorites.filter((id: string) => id !== asset.id)
        : [...favorites, asset.id];
      localStorage.setItem('pk-favorites', JSON.stringify(updated));
      setIsFavorited(!isFavorited);
      window.dispatchEvent(new Event('favorites-updated'));
    }
  };

  const price = getAssetPrice(asset);
  const isNew = asset.popularity > 950;
  const isPremium = asset.type === 'Premium';

  return (
    <div className="group flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 hover:shadow-[0_6px_28px_rgba(0,0,0,0.08)] transition-all duration-300">
      {/* Preview Area */}
      <div className="relative aspect-[4/3] flex items-center justify-center bg-gray-50 border-b border-gray-100 overflow-hidden">
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5 z-10">
          {isPremium && (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-brand-primary text-white">
              Premium
            </span>
          )}
          {isNew && (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-brand-accent text-white">
              New
            </span>
          )}
        </div>

        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className={`absolute top-3 right-3 z-10 p-1.5 rounded-lg border transition-all cursor-pointer ${
            isFavorited
              ? 'bg-brand-secondary/10 border-brand-secondary/30 text-brand-secondary'
              : 'bg-white border-gray-200 text-gray-300 hover:text-brand-secondary hover:border-brand-secondary/30'
          }`}
        >
          <Heart className="w-3.5 h-3.5 fill-current" />
        </button>

        {/* Component preview */}
        <div className="scale-90 group-hover:scale-[0.95] transition-transform duration-500 w-full flex items-center justify-center p-4">
          <AssetPreviewRenderer id={asset.id} />
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col gap-3">
        {/* Name + price */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-bold text-gray-900 leading-snug">{asset.name}</h3>
          <span
            className={`text-xs font-black flex-shrink-0 ${
              price === 'Free' ? 'text-brand-accent' : 'text-gray-900'
            }`}
          >
            {price}
          </span>
        </div>

        {/* Description */}
        <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2">
          {asset.description}
        </p>

        {/* Tags row */}
        <div className="flex flex-wrap gap-1.5">
          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold text-gray-500 bg-gray-100 uppercase tracking-wider">
            {asset.category}
          </span>
          {asset.type === 'Free' && (
            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold text-brand-accent bg-brand-accent/8 uppercase tracking-wider">
              Free
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          href={`/assets/${asset.id}`}
          className="mt-1 w-full py-2 rounded-xl bg-gray-50 hover:bg-brand-primary hover:text-white border border-gray-200 hover:border-brand-primary text-gray-700 text-xs font-bold text-center transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          Customize <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};
export default AssetCard;
