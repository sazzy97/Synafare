'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface BrandSettings {
  primary: string;
  secondary: string;
  accent: string;
  background: string; // Canvas preview wrapper bg
  radius: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  shadow: 'none' | 'subtle' | 'layered' | 'glow';
  gradient: 'none' | 'soft' | 'radiant' | 'linear';
  font: 'sans' | 'mono' | 'outfit' | 'inter';
  darkMode: boolean;
  name: string;
}

export interface PresetPalette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  radius: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  shadow: 'none' | 'subtle' | 'layered' | 'glow';
  gradient: 'none' | 'soft' | 'radiant' | 'linear';
  font: 'sans' | 'mono' | 'outfit' | 'inter';
  darkMode: boolean;
}

export const PRESETS: PresetPalette[] = [
  {
    name: 'Stripe Indigo',
    primary: '#6366f1',
    secondary: '#ec4899',
    accent: '#06b6d4',
    background: '#030712',
    radius: 'md',
    shadow: 'glow',
    gradient: 'none',
    font: 'sans',
    darkMode: true
  },
  {
    name: 'Linear Violet',
    primary: '#8b5cf6',
    secondary: '#3b82f6',
    accent: '#10b981',
    background: '#090514',
    radius: 'lg',
    shadow: 'layered',
    gradient: 'soft',
    font: 'inter',
    darkMode: true
  },
  {
    name: 'Framer Blue',
    primary: '#0066ff',
    secondary: '#ff007f',
    accent: '#00f2fe',
    background: '#040b19',
    radius: 'xl',
    shadow: 'glow',
    gradient: 'radiant',
    font: 'outfit',
    darkMode: true
  },
  {
    name: 'Cyberpunk Glow',
    primary: '#ff007f',
    secondary: '#00f2fe',
    accent: '#facc15',
    background: '#0c0214',
    radius: 'sm',
    shadow: 'glow',
    gradient: 'linear',
    font: 'mono',
    darkMode: true
  },
  {
    name: 'Emerald Mint',
    primary: '#059669',
    secondary: '#10b981',
    accent: '#34d399',
    background: '#020d0a',
    radius: 'md',
    shadow: 'subtle',
    gradient: 'none',
    font: 'sans',
    darkMode: true
  },
  {
    name: 'Sunset Minimal',
    primary: '#f97316',
    secondary: '#ef4444',
    accent: '#eab308',
    background: '#fcfcfc', // Light mode default
    radius: 'xl',
    shadow: 'subtle',
    gradient: 'soft',
    font: 'outfit',
    darkMode: false
  },
];

interface BrandColorContextType {
  settings: BrandSettings;
  setSettings: (settings: Partial<BrandSettings>) => void;
  applyPreset: (presetName: string) => void;
  resetSettings: () => void;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    name: string;
  };
  setColors: (newColors: Partial<{ primary: string; secondary: string; accent: string; name: string }>) => void;
}

const defaultSettings: BrandSettings = {
  primary: '#6366f1',
  secondary: '#ec4899',
  accent: '#06b6d4',
  background: '#030712',
  radius: 'md',
  shadow: 'glow',
  gradient: 'none',
  font: 'sans',
  darkMode: true,
  name: 'Stripe Indigo',
};

const BrandColorContext = createContext<BrandColorContextType | undefined>(undefined);

// Helper to convert hex to RGB components
const hexToRgbComponents = (hex: string): string => {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  
  if (result) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `${r}, ${g}, ${b}`;
  }
  return '99, 102, 241';
};

// Helper to darken a hex color (for hover states)
const darkenHex = (hex: string, percent = 15): string => {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) - amt;
  const G = ((num >> 8) & 0x00ff) - amt;
  const B = (num & 0x0000ff) - amt;
  
  return `#${(
    0x1000000 +
    (R < 0 ? 0 : R > 255 ? 255 : R) * 0x10000 +
    (G < 0 ? 0 : G > 255 ? 255 : G) * 0x100 +
    (B < 0 ? 0 : B > 255 ? 255 : B)
  )
    .toString(16)
    .slice(1)}`;
};

export const BrandColorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettingsState] = useState<BrandSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pk-brand-settings');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return defaultSettings;
        }
      }
    }
    return defaultSettings;
  });

  const setSettings = (newSettings: Partial<BrandSettings>) => {
    setSettingsState((prev) => {
      const updated = {
        ...prev,
        ...newSettings,
        name: newSettings.name !== undefined ? newSettings.name : 'Custom',
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('pk-brand-settings', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const applyPreset = (presetName: string) => {
    const preset = PRESETS.find((p) => p.name === presetName);
    if (preset) {
      setSettings({
        primary: preset.primary,
        secondary: preset.secondary,
        accent: preset.accent,
        background: preset.background,
        radius: preset.radius,
        shadow: preset.shadow,
        gradient: preset.gradient,
        font: preset.font,
        darkMode: preset.darkMode,
        name: preset.name,
      });
    }
  };

  const resetSettings = () => {
    setSettingsState(defaultSettings);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pk-brand-settings');
    }
  };

  // Sync settings with DOM element styles
  useEffect(() => {
    const root = document.documentElement;
    
    // 1. Sync Hexes & Hovers
    root.style.setProperty('--brand-primary', settings.primary);
    root.style.setProperty('--brand-secondary', settings.secondary);
    root.style.setProperty('--brand-accent', settings.accent);
    root.style.setProperty('--brand-primary-hover', darkenHex(settings.primary));
    root.style.setProperty('--brand-secondary-hover', darkenHex(settings.secondary));
    root.style.setProperty('--brand-accent-hover', darkenHex(settings.accent));
    
    // 2. Sync RGBs for Alpha glows
    const primaryRgb = hexToRgbComponents(settings.primary);
    const secondaryRgb = hexToRgbComponents(settings.secondary);
    const accentRgb = hexToRgbComponents(settings.accent);
    root.style.setProperty('--brand-primary-rgb', primaryRgb);
    root.style.setProperty('--brand-secondary-rgb', secondaryRgb);
    root.style.setProperty('--brand-accent-rgb', accentRgb);

    // 3. Sync Radius
    let radiusPx = '12px'; // Medium (default)
    if (settings.radius === 'sm') radiusPx = '4px';
    if (settings.radius === 'lg') radiusPx = '24px';
    if (settings.radius === 'xl') radiusPx = '36px';
    if (settings.radius === 'full') radiusPx = '9999px';
    root.style.setProperty('--brand-radius', radiusPx);

    // 4. Sync Shadows
    let shadowValue = 'none';
    if (settings.shadow === 'subtle') shadowValue = '0 2px 4px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)';
    if (settings.shadow === 'layered') shadowValue = '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)';
    if (settings.shadow === 'glow') shadowValue = `0 0 25px rgba(${primaryRgb}, 0.25)`;
    root.style.setProperty('--brand-shadow', shadowValue);

    // 5. Sync Fonts
    let fontFamily = 'var(--font-geist-sans), sans-serif';
    if (settings.font === 'mono') fontFamily = 'var(--font-geist-mono), monospace';
    if (settings.font === 'inter') fontFamily = 'var(--font-inter), sans-serif';
    if (settings.font === 'outfit') fontFamily = 'var(--font-outfit), sans-serif';
    root.style.setProperty('--brand-font', fontFamily);

    // 6. Sync Gradient Style
    let gradientValue = 'none';
    if (settings.gradient === 'soft') gradientValue = `radial-gradient(circle at center, ${settings.primary}22 0%, transparent 60%)`;
    if (settings.gradient === 'radiant') gradientValue = `linear-gradient(135deg, ${settings.primary} 0%, ${settings.secondary} 100%)`;
    if (settings.gradient === 'linear') gradientValue = `linear-gradient(to right, ${settings.primary}, ${settings.secondary}, ${settings.accent})`;
    root.style.setProperty('--brand-gradient', gradientValue);
    
    // 7. Sync Dark Mode Toggle (applies class on HTML element)
    if (settings.darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

  }, [settings]);

  // Backward compatibility selectors (so components calling useBrandColors or old values don't break!)
  const colors = {
    primary: settings.primary,
    secondary: settings.secondary,
    accent: settings.accent,
    name: settings.name
  };

  const setColors = (newColors: Partial<{ primary: string; secondary: string; accent: string; name: string }>) => {
    setSettings(newColors as any);
  };

  return (
    <BrandColorContext.Provider value={{ settings, setSettings, applyPreset, resetSettings, colors, setColors } as any}>
      {children}
    </BrandColorContext.Provider>
  );
};

export const useBrandColors = () => {
  const context = useContext(BrandColorContext);
  if (!context) {
    throw new Error('useBrandColors must be used within a BrandColorProvider');
  }
  return context;
};
