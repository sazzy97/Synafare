'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AssetCard from '@/components/ui/AssetCard';
import EmptyState from '@/components/ui/EmptyState';
import { UI_ASSETS, UIAsset } from '@/data/assetsData';
import {
  Search,
  RefreshCw,
  X,
  ChevronDown,
  LayoutDashboard,
  Smartphone,
  LayoutGrid,
  MousePointer2,
  Tag,
  CreditCard,
  FileImage,
  Sparkles,
  Zap,
} from 'lucide-react';

type CategoryFilter = 'All' | 'Hero' | 'Dashboard' | 'Cards' | 'Buttons' | 'Pricing' | 'Landing Pages' | 'Mobile UI' | 'Icons' | 'Illustrations';
type LicenseFilter = 'All' | 'Free' | 'Premium';
type SortOption = 'popular' | 'newest' | 'free-first' | 'premium-first';

const matchCollectionAsset = (collectionId: string, asset: UIAsset): boolean => {
  const nameLower = asset.name.toLowerCase();
  if (collectionId === 'fintech') return asset.category === 'Dashboard' || asset.category === 'Pricing' || nameLower.includes('finance') || nameLower.includes('stat') || nameLower.includes('price') || nameLower.includes('wallet');
  if (collectionId === 'healthcare') return asset.category === 'Cards' || asset.category === 'Mobile UI' || nameLower.includes('health') || nameLower.includes('medical');
  if (collectionId === 'ai') return nameLower.includes('ai') || nameLower.includes('generate') || nameLower.includes('prompt') || nameLower.includes('model') || nameLower.includes('chatbot') || asset.category === 'Illustrations';
  if (collectionId === 'saas') return asset.category === 'Landing Pages' || asset.category === 'Dashboard' || asset.category === 'Hero';
  if (collectionId === 'real-estate') return nameLower.includes('home') || nameLower.includes('house') || nameLower.includes('property') || nameLower.includes('lease');
  if (collectionId === 'travel') return nameLower.includes('travel') || nameLower.includes('trip') || nameLower.includes('flight') || nameLower.includes('booking');
  if (collectionId === 'education') return nameLower.includes('learn') || nameLower.includes('course') || nameLower.includes('class') || nameLower.includes('education');
  if (collectionId === 'productivity') return nameLower.includes('task') || nameLower.includes('list') || nameLower.includes('calendar') || nameLower.includes('kanban');
  return true;
};

const COLLECTION_NAMES: Record<string, string> = {
  fintech: 'Fintech',
  healthcare: 'Healthcare',
  ai: 'Artificial Intelligence',
  saas: 'SaaS Platforms',
  'real-estate': 'Real Estate',
  travel: 'Travel & Leisure',
  education: 'Education & LMS',
  productivity: 'Productivity Tools',
};

const COLLECTION_ICONS: Record<string, React.ReactNode> = {
  ai: <Sparkles className="w-3.5 h-3.5" />,
  saas: <LayoutDashboard className="w-3.5 h-3.5" />,
  fintech: <CreditCard className="w-3.5 h-3.5" />,
  'real-estate': <LayoutGrid className="w-3.5 h-3.5" />,
  healthcare: <Zap className="w-3.5 h-3.5" />,
  travel: <Tag className="w-3.5 h-3.5" />,
  education: <FileImage className="w-3.5 h-3.5" />,
  productivity: <MousePointer2 className="w-3.5 h-3.5" />,
};

const PAGE_SIZE = 9;

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedLicense, setSelectedLicense] = useState<LicenseFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const col = params.get('collection');
      if (col && COLLECTION_NAMES[col]) setSelectedCollection(col);
    }
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, selectedCategory, selectedLicense, sortBy, selectedCollection]);

  // Collection sidebar counts
  const collectionCounts = useMemo(() => {
    return Object.fromEntries(
      Object.keys(COLLECTION_NAMES).map((id) => [
        id,
        UI_ASSETS.filter((a) => matchCollectionAsset(id, a)).length,
      ])
    );
  }, []);

  const processedAssets = useMemo(() => {
    let items = UI_ASSETS.filter((asset) => {
      const matchesCat = selectedCategory === 'All' || asset.category === selectedCategory;
      const matchesLic = selectedLicense === 'All' || asset.type === selectedLicense;
      const matchesQ =
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCol = !selectedCollection || matchCollectionAsset(selectedCollection, asset);
      return matchesCat && matchesLic && matchesQ && matchesCol;
    });

    items.sort((a, b) => {
      if (sortBy === 'popular') return b.popularity - a.popularity;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'free-first') {
        if (a.type === 'Free' && b.type !== 'Free') return -1;
        if (a.type !== 'Free' && b.type === 'Free') return 1;
        return b.popularity - a.popularity;
      }
      if (sortBy === 'premium-first') {
        if (a.type === 'Premium' && b.type !== 'Premium') return -1;
        if (a.type !== 'Premium' && b.type === 'Premium') return 1;
        return b.popularity - a.popularity;
      }
      return 0;
    });

    return items;
  }, [searchQuery, selectedCategory, selectedLicense, sortBy, selectedCollection]);

  const visibleAssets = processedAssets.slice(0, visibleCount);
  const hasMore = visibleCount < processedAssets.length;

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLicense('All');
    setSortBy('popular');
    setSelectedCollection(null);
    setVisibleCount(PAGE_SIZE);
    if (typeof window !== 'undefined') window.history.replaceState({}, '', window.location.pathname);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-white min-h-screen">
        {/* Page Header */}
        <div className="border-b border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.15em] flex items-center gap-1.5">
                <span className="w-4 h-px bg-brand-primary inline-block" />
                Design Excellence
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                UI Asset{' '}
                <em className="not-italic text-brand-primary font-black">Store</em>
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Explore a curated library of 100+ precision-engineered components, dashboards, and mobile kits built for visionary developers.
              </p>
            </div>
          </div>
        </div>

        {/* Search + Sort Toolbar */}
        <div className="border-b border-gray-100 bg-white sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
            {/* Search input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
              <input
                type="text"
                placeholder="Search templates, kits, or UI elements..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-20 py-2.5 text-sm border border-gray-200 rounded-xl bg-white text-gray-800 placeholder-gray-300 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-[10px] font-bold text-gray-300 bg-gray-100 px-1.5 py-0.5 rounded-md select-none">
                <span>⌘</span><span>K</span>
              </span>
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <span className="hidden sm:inline">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-xl bg-white text-gray-700 text-xs font-semibold focus:outline-none focus:border-brand-primary cursor-pointer"
                >
                  <option value="popular">Popularity</option>
                  <option value="newest">Newest</option>
                  <option value="free-first">Free First</option>
                  <option value="premium-first">Premium First</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Find Assets CTA */}
            <button
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-bold transition-colors cursor-pointer shadow-glow-primary flex-shrink-0"
            >
              Find Assets
            </button>
          </div>
        </div>

        {/* Body: sidebar + grid */}
        <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8 items-start">

          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:flex flex-col gap-5 w-52 flex-shrink-0 sticky top-36">
            {/* Curated Collections */}
            <div className="space-y-2">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.14em] block px-1">
                Curated Collections
              </span>
              <div className="flex flex-col gap-0.5">
                {Object.entries(COLLECTION_NAMES).map(([id, name]) => {
                  const isActive = selectedCollection === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setSelectedCollection(isActive ? null : id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                        isActive
                          ? 'bg-brand-primary/10 text-brand-primary'
                          : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={isActive ? 'text-brand-primary' : 'text-gray-400'}>
                          {COLLECTION_ICONS[id]}
                        </span>
                        {name}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${isActive ? 'bg-brand-primary/15 text-brand-primary' : 'bg-gray-100 text-gray-400'}`}>
                        {collectionCounts[id] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* License filter */}
            <div className="space-y-2 pt-4 border-t border-gray-100">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.14em] block px-1">
                License
              </span>
              {(['All', 'Free', 'Premium'] as LicenseFilter[]).map((lic) => (
                <label key={lic} className="flex items-center gap-2.5 px-1 cursor-pointer text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors">
                  <input
                    type="radio"
                    name="license"
                    checked={selectedLicense === lic}
                    onChange={() => setSelectedLicense(lic)}
                    className="accent-brand-primary w-3.5 h-3.5 cursor-pointer"
                  />
                  {lic === 'All' ? 'All Assets' : `${lic} Only`}
                </label>
              ))}
            </div>

            {/* Reset */}
            {(searchQuery || selectedCategory !== 'All' || selectedLicense !== 'All' || selectedCollection) && (
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 hover:text-gray-800 hover:border-gray-300 text-xs font-semibold cursor-pointer transition-all"
              >
                <RefreshCw className="w-3 h-3" /> Reset Filters
              </button>
            )}

            {/* Upgrade card */}
            <div className="rounded-2xl bg-gray-900 p-4 space-y-3 mt-2">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">Unlimited Access</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed">Get every asset with PaletteKit Plus.</p>
              </div>
              <Link href="/pricing">
                <button className="w-full py-2 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-bold transition-colors cursor-pointer">
                  Upgrade Now
                </button>
              </Link>
            </div>
          </aside>

          {/* ASSET GRID */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            {/* Active collection filter pill */}
            {selectedCollection && COLLECTION_NAMES[selectedCollection] && (
              <div className="flex items-center gap-2 self-start bg-brand-primary/8 border border-brand-primary/20 px-3.5 py-1.5 rounded-full">
                <span className="text-[10px] font-black text-brand-primary uppercase tracking-wider">
                  {COLLECTION_NAMES[selectedCollection]}
                </span>
                <button
                  onClick={() => { setSelectedCollection(null); if (typeof window !== 'undefined') window.history.replaceState({}, '', window.location.pathname); }}
                  className="text-brand-primary/60 hover:text-brand-primary transition-colors cursor-pointer ml-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Category chips row */}
            <div className="flex flex-wrap gap-2">
              {(['All', 'Hero', 'Dashboard', 'Cards', 'Buttons', 'Pricing', 'Landing Pages', 'Mobile UI', 'Icons', 'Illustrations'] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-brand-primary text-white shadow-glow-primary'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            {visibleAssets.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {visibleAssets.map((asset) => (
                    <AssetCard key={asset.id} asset={asset} />
                  ))}
                </div>

                {/* Results count + Load More */}
                <div className="flex flex-col items-center gap-4 pt-4">
                  <p className="text-xs text-gray-400 font-medium">
                    Showing <span className="font-bold text-gray-600">{visibleAssets.length}</span> of{' '}
                    <span className="font-bold text-gray-600">{processedAssets.length}</span> Assets
                  </p>
                  {hasMore && (
                    <button
                      onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                      className="px-8 py-2.5 rounded-xl border border-gray-200 bg-white hover:border-brand-primary hover:text-brand-primary text-gray-600 text-sm font-semibold transition-all cursor-pointer shadow-sm"
                    >
                      Load More Assets
                    </button>
                  )}
                </div>
              </>
            ) : (
              <EmptyState
                title="No assets found"
                description="Try adjusting your filters or search terms."
                actionText="Reset Filters"
                onAction={handleReset}
              />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
