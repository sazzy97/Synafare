'use client';

import React, { useState, useEffect } from 'react';
import { useBrandColors, PRESETS, BrandSettings } from '@/context/BrandColorContext';
import { useAuth } from '@/context/AuthContext';
import { 
  Palette, 
  RotateCcw, 
  Moon, 
  Sun, 
  Trash2, 
  FolderPlus, 
  Lock, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

interface BrandCustomizerProps {
  className?: string;
  showTitle?: boolean;
}

export const BrandCustomizer: React.FC<BrandCustomizerProps> = ({
  className = '',
  showTitle = true,
}) => {
  const { settings, setSettings, applyPreset, resetSettings } = useBrandColors();
  const { user } = useAuth();

  // Cast settings to BrandSettings
  const currentSettings = settings as BrandSettings;

  // Active customizer tab state
  const [activeTab, setActiveTab] = useState<'styles' | 'kits'>('styles');

  // Brand Kits states
  const [brands, setBrands] = useState<any[]>([]);
  const [loadingKits, setLoadingKits] = useState(false);
  const [newBrandName, setNewBrandName] = useState('');
  const [savingBrand, setSavingBrand] = useState(false);

  // Fetch brand kits from database (or fallback to local storage)
  const fetchBrands = async () => {
    if (!user) {
      if (typeof window !== 'undefined') {
        const local = JSON.parse(localStorage.getItem('pk-local-brands') || '[]');
        setBrands(local);
      }
      return;
    }
    
    setLoadingKits(true);
    try {
      const res = await fetch(`/api/brands?userId=${user.id}`);
      const data = await res.json();
      if (data.mock) {
        const local = JSON.parse(localStorage.getItem('pk-local-brands') || '[]');
        setBrands(local);
      } else {
        setBrands(data.brands || []);
      }
    } catch (err) {
      const local = JSON.parse(localStorage.getItem('pk-local-brands') || '[]');
      setBrands(local);
    } finally {
      setLoadingKits(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, [user, activeTab]);

  // Apply brand kit variables to current settings
  const handleApplyBrandKit = (kit: any) => {
    setSettings({
      name: kit.name,
      primary: kit.primary_color,
      secondary: kit.secondary_color,
      accent: kit.accent_color,
      font: kit.typography as any,
      radius: kit.radius as any,
      shadow: kit.shadow_style as any,
    });
  };

  // Save current configurations
  const handleSaveBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrandName.trim()) return;

    setSavingBrand(true);
    const newKit = {
      name: newBrandName,
      primary_color: currentSettings.primary,
      secondary_color: currentSettings.secondary,
      accent_color: currentSettings.accent,
      typography: currentSettings.font,
      radius: currentSettings.radius,
      shadow_style: currentSettings.shadow,
    };

    try {
      if (user) {
        const res = await fetch('/api/brands', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...newKit,
            userId: user.id,
            logoUrl: '',
          })
        });
        const data = await res.json();
        if (data.mock) {
          saveToLocalStorage(newKit);
        } else {
          fetchBrands();
        }
      } else {
        saveToLocalStorage(newKit);
      }
      setNewBrandName('');
    } catch (err) {
      saveToLocalStorage(newKit);
    } finally {
      setSavingBrand(false);
    }
  };

  const saveToLocalStorage = (kit: any) => {
    if (typeof window !== 'undefined') {
      const local = JSON.parse(localStorage.getItem('pk-local-brands') || '[]');
      const createdKit = {
        id: Math.random().toString(36).substring(7),
        ...kit,
        created_at: new Date().toISOString()
      };
      localStorage.setItem('pk-local-brands', JSON.stringify([createdKit, ...local]));
      setBrands([createdKit, ...local]);
    }
  };

  // Delete brand kit
  const handleDeleteBrand = async (id: string) => {
    if (!user) {
      deleteFromLocalStorage(id);
      return;
    }

    try {
      const res = await fetch(`/api/brands?id=${id}&userId=${user.id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.mock) {
        deleteFromLocalStorage(id);
      } else {
        fetchBrands();
      }
    } catch (err) {
      deleteFromLocalStorage(id);
    }
  };

  const deleteFromLocalStorage = (id: string) => {
    if (typeof window !== 'undefined') {
      const local = JSON.parse(localStorage.getItem('pk-local-brands') || '[]');
      const filtered = local.filter((k: any) => k.id !== id);
      localStorage.setItem('pk-local-brands', JSON.stringify(filtered));
      setBrands(filtered);
    }
  };

  return (
    <div className={`space-y-6 text-left ${className}`}>
      
      {/* Title Header */}
      {showTitle && (
        <div className="flex justify-between items-center border-b border-white/5 pb-3">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-brand-secondary" /> Brand Customizer
          </h3>
          <button
            onClick={resetSettings}
            className="text-[10px] font-bold text-gray-500 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            title="Reset to default settings"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      )}

      {/* Tabs Selector */}
      <div className="flex border-b border-white/5 pb-2 text-[10px] font-bold uppercase tracking-wider gap-4">
        <button
          onClick={() => setActiveTab('styles')}
          className={`pb-1 cursor-pointer transition-colors ${
            activeTab === 'styles' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-white'
          }`}
        >
          Styles
        </button>
        <button
          onClick={() => setActiveTab('kits')}
          className={`pb-1 cursor-pointer transition-colors ${
            activeTab === 'kits' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-white'
          }`}
        >
          Brand Kits ({brands.length})
        </button>
      </div>

      {/* TAB 1: STYLES CUSTOMIZER */}
      {activeTab === 'styles' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Preset Palette Selector */}
          <div className="space-y-2">
            <label className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block">
              Preset Palettes
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((preset) => {
                const isSelected = currentSettings.name === preset.name;
                return (
                  <button
                    key={preset.name}
                    onClick={() => applyPreset(preset.name)}
                    className={`p-2.5 border rounded-xl text-[10px] font-bold cursor-pointer transition-all flex items-center gap-1.5 truncate ${
                      isSelected
                        ? 'bg-brand-primary/10 text-brand-primary border-brand-primary/30'
                        : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <span 
                      className="w-2.5 h-2.5 rounded-full border border-gray-950 flex-shrink-0" 
                      style={{ backgroundColor: preset.primary }}
                    ></span>
                    <span className="truncate">{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core brand colors picker */}
          <div className="space-y-3 pt-2 border-t border-white/5">
            <label className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block">
              Brand Colors
            </label>
            
            {/* Primary Color */}
            <div className="flex items-center justify-between p-2.5 bg-gray-950/40 border border-white/5 rounded-2xl">
              <span className="text-[10px] text-gray-300 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-primary"></span> Primary
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={currentSettings.primary}
                  onChange={(e) => setSettings({ primary: e.target.value })}
                  className="bg-transparent border-0 text-right text-xs font-mono text-gray-300 w-16 focus:outline-none"
                />
                <input
                  type="color"
                  value={currentSettings.primary}
                  onChange={(e) => setSettings({ primary: e.target.value })}
                  className="w-5 h-5 rounded-lg border-0 bg-transparent cursor-pointer"
                />
              </div>
            </div>

            {/* Secondary Color */}
            <div className="flex items-center justify-between p-2.5 bg-gray-950/40 border border-white/5 rounded-2xl">
              <span className="text-[10px] text-gray-300 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-secondary"></span> Secondary
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={currentSettings.secondary}
                  onChange={(e) => setSettings({ secondary: e.target.value })}
                  className="bg-transparent border-0 text-right text-xs font-mono text-gray-300 w-16 focus:outline-none"
                />
                <input
                  type="color"
                  value={currentSettings.secondary}
                  onChange={(e) => setSettings({ secondary: e.target.value })}
                  className="w-5 h-5 rounded-lg border-0 bg-transparent cursor-pointer"
                />
              </div>
            </div>

            {/* Accent Color */}
            <div className="flex items-center justify-between p-2.5 bg-gray-950/40 border border-white/5 rounded-2xl">
              <span className="text-[10px] text-gray-300 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent"></span> Accent
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={currentSettings.accent}
                  onChange={(e) => setSettings({ accent: e.target.value })}
                  className="bg-transparent border-0 text-right text-xs font-mono text-gray-300 w-16 focus:outline-none"
                />
                <input
                  type="color"
                  value={currentSettings.accent}
                  onChange={(e) => setSettings({ accent: e.target.value })}
                  className="w-5 h-5 rounded-lg border-0 bg-transparent cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Preview Canvas background picker */}
          <div className="space-y-3 pt-2 border-t border-white/5">
            <label className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block">
              Canvas Customization
            </label>
            
            {/* Canvas BG */}
            <div className="flex items-center justify-between p-2.5 bg-gray-950/40 border border-white/5 rounded-2xl">
              <span className="text-[10px] text-gray-300 font-semibold">Canvas Background</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={currentSettings.background}
                  onChange={(e) => setSettings({ background: e.target.value })}
                  className="bg-transparent border-0 text-right text-xs font-mono text-gray-300 w-16 focus:outline-none"
                />
                <input
                  type="color"
                  value={currentSettings.background}
                  onChange={(e) => setSettings({ background: e.target.value })}
                  className="w-5 h-5 rounded-lg border-0 bg-transparent cursor-pointer"
                />
              </div>
            </div>

            {/* Dark Mode toggle */}
            <div className="flex items-center justify-between p-2.5 bg-gray-950/40 border border-white/5 rounded-2xl">
              <span className="text-[10px] text-gray-300 font-semibold">Theme Mode</span>
              <button
                onClick={() => setSettings({ darkMode: !currentSettings.darkMode })}
                className="p-1.5 rounded-xl border border-white/10 hover:border-brand-primary text-gray-400 hover:text-white bg-white/5 cursor-pointer flex items-center gap-1.5 transition-all text-[10px] font-bold"
              >
                {currentSettings.darkMode ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-brand-primary" /> Dark Mode
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-brand-secondary" /> Light Mode
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Geometry and Layout (Radius & Shadow) */}
          <div className="space-y-4 pt-2 border-t border-white/5">
            <label className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block">
              Layout Geometry
            </label>

            {/* Radius selector */}
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase">
                <span>Border Radius</span>
                <span className="text-brand-primary font-mono">{currentSettings.radius}</span>
              </div>
              <div className="flex border border-white/5 bg-gray-950/40 p-1 rounded-2xl text-[9px] font-bold">
                {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setSettings({ radius: r })}
                    className={`flex-1 py-1.5 rounded-xl cursor-pointer uppercase transition-all ${
                      currentSettings.radius === r
                        ? 'bg-brand-primary text-white shadow-glow-primary'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Shadow selector */}
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase">
                <span>Shadow Effect</span>
                <span className="text-brand-primary font-mono">{currentSettings.shadow}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[9px] font-bold">
                {(['none', 'subtle', 'layered', 'glow'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSettings({ shadow: s })}
                    className={`py-2 border rounded-xl cursor-pointer uppercase transition-all ${
                      currentSettings.shadow === s
                        ? 'border-brand-primary text-brand-primary bg-brand-primary/10'
                        : 'border-white/5 bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Typographies & Gradients (Fonts & Gradients) */}
          <div className="space-y-4 pt-2 border-t border-white/5">
            <label className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block">
              Styles & Typography
            </label>

            {/* Font Selector */}
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase">
                <span>Typography Font</span>
                <span className="text-brand-primary font-mono">{currentSettings.font}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[9px] font-bold">
                {(['sans', 'mono', 'inter', 'outfit'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setSettings({ font: f })}
                    className={`py-2 border rounded-xl cursor-pointer uppercase transition-all ${
                      currentSettings.font === f
                        ? 'border-brand-primary text-brand-primary bg-brand-primary/10'
                        : 'border-white/5 bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Gradient Selector */}
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase">
                <span>Gradient Backdrop</span>
                <span className="text-brand-primary font-mono">{currentSettings.gradient}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[9px] font-bold">
                {(['none', 'soft', 'radiant', 'linear'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setSettings({ gradient: g })}
                    className={`py-2 border rounded-xl cursor-pointer uppercase transition-all ${
                      currentSettings.gradient === g
                        ? 'border-brand-primary text-brand-primary bg-brand-primary/10'
                        : 'border-white/5 bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: USER BRAND KITS STORAGE */}
      {activeTab === 'kits' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Create Brand Kit form */}
          <form onSubmit={handleSaveBrand} className="p-4 border border-white/5 bg-gray-950/40 rounded-2xl space-y-3">
            <h4 className="text-[10px] font-bold text-gray-300 flex items-center gap-1.5">
              <FolderPlus className="w-3.5 h-3.5 text-brand-primary" /> Save Current Preset
            </h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Brand name (e.g. Stripe SaaS)"
                value={newBrandName}
                onChange={(e) => setNewBrandName(e.target.value)}
                required
                className="flex-1 px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-brand-primary transition-all text-xs"
              />
              <button
                type="submit"
                disabled={savingBrand}
                className="px-3 bg-brand-primary hover:opacity-90 disabled:opacity-50 text-white font-bold text-xs rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                {savingBrand ? 'Saving...' : 'Save Kit'}
              </button>
            </div>
          </form>

          {/* Session Sync Status Banner */}
          {!user ? (
            <div className="p-3 bg-brand-secondary/5 border border-brand-secondary/10 rounded-2xl flex items-start gap-2 text-brand-secondary text-[10px] leading-relaxed">
              <Lock className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>
                Brand kits will save locally in temporary cookies. <span className="underline font-bold">Sign In</span> to back up parameters securely to the database.
              </span>
            </div>
          ) : (
            <div className="p-3 bg-brand-primary/5 border border-brand-primary/10 rounded-2xl flex items-center gap-2 text-brand-primary text-[10px] leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                Connected to Supabase. Brand configurations sync dynamically to your profile.
              </span>
            </div>
          )}

          {/* Brand kits list */}
          <div className="space-y-2">
            <label className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block">
              Saved Brand Kits
            </label>

            {loadingKits ? (
              <div className="text-center py-6 text-gray-500 text-[10px] flex items-center justify-center gap-1.5">
                <div className="w-3.5 h-3.5 border-2 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Syncing brand records...</span>
              </div>
            ) : brands.length > 0 ? (
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {brands.map((kit) => {
                  const isCurrentlyApplied = 
                    currentSettings.primary === kit.primary_color &&
                    currentSettings.secondary === kit.secondary_color &&
                    currentSettings.accent === kit.accent_color &&
                    currentSettings.font === kit.typography &&
                    currentSettings.radius === kit.radius &&
                    currentSettings.shadow === kit.shadow_style;

                  return (
                    <div 
                      key={kit.id} 
                      className={`p-3 border rounded-2xl flex justify-between items-center transition-all ${
                        isCurrentlyApplied 
                          ? 'border-brand-primary/40 bg-brand-primary/5' 
                          : 'border-white/5 bg-gray-950/20 hover:border-white/10'
                      }`}
                    >
                      <button
                        onClick={() => handleApplyBrandKit(kit)}
                        className="flex-1 text-left cursor-pointer space-y-1.5 group"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold transition-colors ${
                            isCurrentlyApplied ? 'text-brand-primary' : 'text-white group-hover:text-brand-primary'
                          }`}>
                            {kit.name}
                          </span>
                          {isCurrentlyApplied && (
                            <span className="px-1.5 py-0.5 rounded-md bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[8px] font-black uppercase tracking-wide">
                              Applied
                            </span>
                          )}
                        </div>
                        
                        {/* Preset Preview dots */}
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-1">
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-gray-950" 
                              style={{ backgroundColor: kit.primary_color }}
                              title="Primary Color"
                            ></span>
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-gray-950" 
                              style={{ backgroundColor: kit.secondary_color }}
                              title="Secondary Color"
                            ></span>
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-gray-950" 
                              style={{ backgroundColor: kit.accent_color }}
                              title="Accent Color"
                            ></span>
                          </div>
                          
                          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                            {kit.typography} • {kit.radius} radius
                          </span>
                        </div>
                      </button>

                      <button
                        onClick={() => handleDeleteBrand(kit.id)}
                        className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-red-500/20 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete Brand Kit"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed border-white/5 rounded-2xl bg-white/5 text-gray-500 text-[10px] space-y-1">
                <Sparkles className="w-5 h-5 mx-auto text-gray-600 mb-1" />
                <p className="font-bold text-gray-400">No brand kits saved yet</p>
                <p className="max-w-[200px] mx-auto text-gray-500 text-[9px] leading-relaxed">
                  Adjust customizer variables and save them as presets to build your brand guide.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
export default BrandCustomizer;
