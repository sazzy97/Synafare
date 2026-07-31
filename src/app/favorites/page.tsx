'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Compass, History, Trash2, ArrowRight, FolderHeart, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AssetCard from '@/components/ui/AssetCard';
import { UI_ASSETS, UIAsset } from '@/data/assetsData';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

export default function FavoritesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [favorites, setFavorites] = useState<UIAsset[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<UIAsset[]>([]);
  const [loading, setLoading] = useState(true);

  // Redirect to login if unauthenticated after session check completes
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=favorites');
    }
  }, [user, authLoading, router]);

  // Load bookmarks and history from localStorage
  const loadData = () => {
    if (typeof window !== 'undefined') {
      // 1. Favorites
      const savedFavIds = JSON.parse(localStorage.getItem('pk-favorites') || '[]');
      const matchedFavs = UI_ASSETS.filter((asset) => savedFavIds.includes(asset.id));
      setFavorites(matchedFavs);

      // 2. Recently Viewed
      const savedRecentIds = JSON.parse(localStorage.getItem('pk-recently-viewed') || '[]');
      const matchedRecents = UI_ASSETS.filter((asset) => savedRecentIds.includes(asset.id))
        .sort((a, b) => {
          return savedRecentIds.indexOf(a.id) - savedRecentIds.indexOf(b.id);
        });
      setRecentlyViewed(matchedRecents.slice(0, 4));
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('favorites-updated', loadData);
    return () => {
      window.removeEventListener('favorites-updated', loadData);
    };
  }, []);

  const handleClearHistory = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pk-recently-viewed');
      setRecentlyViewed([]);
    }
  };

  const handleRemoveFavorite = (assetId: string) => {
    if (typeof window !== 'undefined') {
      const savedFavIds = JSON.parse(localStorage.getItem('pk-favorites') || '[]');
      const updated = savedFavIds.filter((id: string) => id !== assetId);
      localStorage.setItem('pk-favorites', JSON.stringify(updated));
      window.dispatchEvent(new Event('favorites-updated'));
    }
  };

  // Lock Screen loader while checking credentials
  if (authLoading || !user) {
    return (
      <>
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.1)]">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-2 text-center">
            <h3 className="text-xl font-bold text-white">Protected Workspace</h3>
            <p className="text-gray-400 text-xs max-w-xs leading-relaxed mx-auto">
              Evaluating active session tokens. Please wait while we authorize your device tunnel...
            </p>
          </div>
          <div className="w-6 h-6 border-2 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 space-y-16">
        
        {/* Header Title Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-white/5 pb-8 text-left">
          <div className="space-y-3">
            <span className="text-brand-secondary text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5">
              <FolderHeart className="w-3.5 h-3.5 text-brand-secondary" /> Bookmarks Directory
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              Your Saved Assets
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
              Locate, personalize, and copy code snippets for your bookmarked components. Toggles and variables persist locally.
            </p>
          </div>
          
          <Link href="/browse" className="self-start sm:self-center">
            <Button variant="outline" size="md" className="flex items-center gap-2 group whitespace-nowrap">
              Continue Browsing <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Loading and Grid Layout */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500 text-xs gap-3">
            <div className="w-6 h-6 border-2 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
            <span>Loading bookmarks...</span>
          </div>
        ) : favorites.length > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {favorites.map((asset) => (
                <div key={asset.id} className="relative group">
                  <button 
                    onClick={() => handleRemoveFavorite(asset.id)}
                    className="absolute top-4 right-16 z-30 p-2 rounded-xl bg-gray-950/80 border border-white/10 hover:border-red-500/30 text-gray-400 hover:text-red-400 backdrop-blur-md transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:block"
                    title="Remove Bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <AssetCard asset={asset} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-12 py-20 border border-dashed border-white/10 rounded-3xl bg-gray-900/10 max-w-lg mx-auto animate-fade-in-up">
            <div className="w-16 h-16 rounded-2xl bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary mb-6 shadow-[0_0_20px_rgba(var(--brand-secondary-rgb),0.1)]">
              <Heart className="w-8 h-8 fill-current text-brand-secondary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No bookmarks saved yet</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Build your custom sandbox component kit by clicking the heart button on cards inside the Browse Asset directory.
            </p>
            <Link href="/browse">
              <Button variant="primary" size="md" className="shadow-glow-primary">
                Browse UI Assets
              </Button>
            </Link>
          </div>
        )}

        {/* Recently Viewed History Section */}
        {recentlyViewed.length > 0 && (
          <div className="space-y-6 border-t border-white/5 pt-12 text-left">
            <div className="flex justify-between items-center">
              <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                <History className="w-5 h-5 text-brand-primary" /> Recently Viewed
              </h2>
              <button
                onClick={handleClearHistory}
                className="text-[10px] font-bold text-gray-500 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                title="Wipe viewed components history"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear History
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recentlyViewed.map((asset) => (
                <Link 
                  key={asset.id}
                  href={`/assets/${asset.id}`}
                  className="p-4 rounded-2xl bg-gray-900/20 border border-white/5 hover:border-brand-primary/20 hover:bg-gray-900/40 transition-all flex flex-col justify-between h-28 group"
                >
                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-brand-primary uppercase tracking-widest">{asset.category}</span>
                    <h4 className="text-xs font-bold text-white group-hover:text-brand-primary transition-colors truncate">{asset.name}</h4>
                    <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed">{asset.description}</p>
                  </div>
                  
                  <span className="text-[9px] font-bold text-gray-400 flex items-center gap-1.5 self-start group-hover:text-white transition-colors">
                    Preview <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </main>

      <Footer />
    </>
  );
}
