'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Menu, X, Check, Palette, LogOut } from 'lucide-react';
import { useBrandColors, PRESETS } from '@/context/BrandColorContext';
import { Button } from './ui/Button';
import { useAuth } from '@/context/AuthContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { colors, applyPreset } = useBrandColors();
  const { user, signOut } = useAuth();

  const [favoritesCount, setFavoritesCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const updateFavCount = () => {
    if (typeof window !== 'undefined') {
      const favorites = JSON.parse(localStorage.getItem('pk-favorites') || '[]');
      setFavoritesCount(favorites.length);
    }
  };

  useEffect(() => {
    updateFavCount();
    window.addEventListener('favorites-updated', updateFavCount);
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('favorites-updated', updateFavCount);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Browse Assets', href: '/browse' },
    { label: 'Collections', href: '/collections' },
    { label: 'Pricing', href: '/pricing' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/80 shadow-sm'
          : 'bg-white border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-black text-white text-sm tracking-wider transition-all duration-300 group-hover:scale-105 shadow-glow-primary">
            P
          </div>
          <span className="font-extrabold text-gray-900 text-lg tracking-tight transition-colors duration-300 group-hover:text-brand-primary">
            PaletteKit
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-500">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-all duration-200 hover:text-gray-900 cursor-pointer relative py-1 ${
                  isActive ? 'text-brand-primary font-semibold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Utility / CTAs */}
        <div className="hidden md:flex items-center gap-3">
          {/* Quick Palette Switcher */}
          <div className="relative">
            <button
              onClick={() => setPaletteMenuOpen(!paletteMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:border-brand-primary/40 text-gray-500 hover:text-gray-800 bg-gray-50 cursor-pointer transition-all text-xs font-semibold hover:bg-white"
            >
              <Palette className="w-3.5 h-3.5 text-brand-primary" />
              <span>Theme</span>
            </button>

            {paletteMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setPaletteMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 p-3 border border-gray-100 rounded-2xl bg-white shadow-xl z-50 animate-fade-in-up">
                  <h4 className="text-gray-400 font-bold uppercase tracking-wider text-[10px] px-2 mb-2">
                    Quick Preset
                  </h4>
                  <div className="space-y-1">
                    {PRESETS.map((preset) => {
                      const isSelected = colors.name === preset.name;
                      return (
                        <button
                          key={preset.name}
                          onClick={() => {
                            applyPreset(preset.name);
                            setPaletteMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs font-semibold cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-brand-primary/8 text-brand-primary'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="flex -space-x-1">
                              <span
                                className="w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                                style={{ backgroundColor: preset.primary }}
                              />
                              <span
                                className="w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                                style={{ backgroundColor: preset.secondary }}
                              />
                            </div>
                            <span>{preset.name}</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-brand-primary" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Favorites */}
          <Link
            href="/favorites"
            className="p-2 rounded-xl border border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300 bg-gray-50 hover:bg-white transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'text-brand-secondary fill-current' : ''}`} />
            {favoritesCount > 0 && (
              <span className="text-xs font-bold text-white bg-brand-secondary px-1.5 py-0.5 rounded-md min-w-[18px] text-center">
                {favoritesCount}
              </span>
            )}
          </Link>

          <div className="w-px h-5 bg-gray-200 mx-1" />

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary flex items-center justify-center font-bold text-xs uppercase"
                title={user.email}
              >
                {user.email ? user.email[0] : 'U'}
              </div>
              <button
                onClick={signOut}
                className="text-xs font-semibold text-gray-400 hover:text-gray-700 transition-colors cursor-pointer flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-semibold text-gray-500 hover:text-gray-900 transition-all cursor-pointer">
                Sign In
              </Link>
              <Link href="/signup">
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <Link
            href="/favorites"
            className="p-2 rounded-xl border border-gray-200 text-gray-400 bg-gray-50 flex items-center gap-1.5"
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'text-brand-secondary fill-current' : ''}`} />
            {favoritesCount > 0 && (
              <span className="text-[10px] font-bold text-white bg-brand-secondary px-1 rounded">
                {favoritesCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:text-gray-800 bg-gray-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white p-6 space-y-6 animate-fade-in-up text-left shadow-lg">
          <nav className="flex flex-col gap-4 text-sm font-semibold text-gray-500">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`hover:text-gray-900 py-1 ${pathname === link.href ? 'text-brand-primary' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-gray-100" />

          <div>
            <h4 className="text-gray-400 font-bold uppercase tracking-wider text-[10px] mb-3">
              Theme Preset
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => { applyPreset(preset.name); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs font-semibold transition-colors ${
                    colors.name === preset.name
                      ? 'border-brand-primary bg-brand-primary/5 text-brand-primary'
                      : 'border-gray-200 bg-gray-50 text-gray-600'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: preset.primary }} />
                  <span className="truncate">{preset.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100" />

          <div className="flex flex-col gap-3">
            {user ? (
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary flex items-center justify-center font-bold text-xs uppercase">
                    {user.email ? user.email[0] : 'U'}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 truncate max-w-[140px]">{user.email}</span>
                </div>
                <button
                  onClick={() => { signOut(); setMobileMenuOpen(false); }}
                  className="text-xs font-bold text-red-500 hover:text-red-600 cursor-pointer flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="w-full">
                  <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="w-full">
                  <Button variant="primary" size="sm" className="w-full">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
