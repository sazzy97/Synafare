'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Monitor, 
  Tablet, 
  Phone, 
  Grid, 
  Copy, 
  Check, 
  RotateCcw, 
  Download, 
  Palette, 
  Sliders, 
  Code, 
  Moon, 
  Sun, 
  User, 
  Compass, 
  Tag,
  Lock
} from 'lucide-react';
import { UIAsset } from '@/data/assetsData';
import { useBrandColors, BrandSettings } from '@/context/BrandColorContext';
import { AssetPreviewRenderer } from './AssetPreviewRenderer';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { BrandCustomizer } from './BrandCustomizer';

interface AssetDetailClientProps {
  asset: UIAsset;
}

type Viewport = 'desktop' | 'tablet' | 'mobile';
type CodeType = 'tailwind-vars' | 'tailwind-hex' | 'css';

const FigmaIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    <path d="M12 9h3.5a3.5 3.5 0 1 1 0 7H12V9z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
  </svg>
);

export const AssetDetailClient: React.FC<AssetDetailClientProps> = ({ asset }) => {
  const { settings, setSettings, colors } = useBrandColors();
  const currentSettings = settings as BrandSettings;

  // Viewport states
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [showGrid, setShowGrid] = useState(true);

  // Track recently viewed items in localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const recentlyViewed = JSON.parse(localStorage.getItem('pk-recently-viewed') || '[]');
      const filtered = recentlyViewed.filter((id: string) => id !== asset.id);
      const updated = [asset.id, ...filtered].slice(0, 8); // Keep up to 8 items
      localStorage.setItem('pk-recently-viewed', JSON.stringify(updated));
    }
  }, [asset.id]);
  
  // Exporter states
  const [activeCodeType, setActiveCodeType] = useState<CodeType>('tailwind-vars');
  const [copied, setCopied] = useState(false);
  const [figmaSynced, setFigmaSynced] = useState(false);

  // Download states
  const [downloadDropdownOpen, setDownloadDropdownOpen] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  // Mock Designer info
  const designer = {
    name: 'Alex Carter',
    role: 'Principal Designer at PaletteKit',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'
  };

  // Mock Tags based on category
  const tags = useMemo(() => {
    const defaultTags = ['Responsive', 'Tailwind v4', 'React', 'Premium'];
    if (asset.category === 'Buttons') return [...defaultTags, 'Interactive', 'Micro-interactions', 'Glow border'];
    if (asset.category === 'Cards') return [...defaultTags, 'SaaS', 'Feature block', 'Dashboard element'];
    if (asset.category === 'Pricing') return [...defaultTags, 'Conversion', 'Stripe style', 'Toggles'];
    if (asset.category === 'Hero') return [...defaultTags, 'Landing page', 'Call to action', 'Main header'];
    return [...defaultTags, 'Interface', 'Modern', 'Clean'];
  }, [asset.category]);

  // Convert Border Radius selection to raw CSS pixel size
  const borderRadiusCSSValue = useMemo(() => {
    switch (currentSettings.radius) {
      case 'sm': return '4px';
      case 'md': return '12px';
      case 'lg': return '24px';
      case 'xl': return '36px';
      case 'full': return '9999px';
      default: return '12px';
    }
  }, [currentSettings.radius]);

  // Convert Shadow Style selection to raw CSS shadow rule
  const shadowCSSValue = useMemo(() => {
    switch (currentSettings.shadow) {
      case 'none': return 'none';
      case 'subtle': return '0 2px 4px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.1)';
      case 'layered': return '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)';
      case 'glow': return `0 0 25px rgba(${colors.primary.startsWith('#') ? hexToRgbComponents(colors.primary) : '99, 102, 241'}, 0.35)`;
      default: return 'none';
    }
  }, [currentSettings.shadow, colors.primary]);

  // Helper to get RGB numbers from hex
  function hexToRgbComponents(hex: string): string {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    if (result) {
      return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
    }
    return '99, 102, 241';
  }

  // Compile code template based on custom settings
  const compiledCode = useMemo(() => {
    let template = asset.codeTemplate;
    
    if (activeCodeType === 'tailwind-hex') {
      template = template
        .replace(/bg-brand-primary-hover/g, `hover:bg-[${colors.primary}]`)
        .replace(/bg-brand-primary/g, `bg-[${colors.primary}]`)
        .replace(/text-brand-primary/g, `text-[${colors.primary}]`)
        .replace(/border-brand-primary/g, `border-[${colors.primary}]`)
        
        .replace(/bg-brand-secondary-hover/g, `hover:bg-[${colors.secondary}]`)
        .replace(/bg-brand-secondary/g, `bg-[${colors.secondary}]`)
        .replace(/text-brand-secondary/g, `text-[${colors.secondary}]`)
        .replace(/border-brand-secondary/g, `border-[${colors.secondary}]`)
        
        .replace(/bg-brand-accent-hover/g, `hover:bg-[${colors.accent}]`)
        .replace(/bg-brand-accent/g, `bg-[${colors.accent}]`)
        .replace(/text-brand-accent/g, `text-[${colors.accent}]`)
        .replace(/border-brand-accent/g, `border-[${colors.accent}]`);
      
      if (currentSettings.radius !== 'md') {
        template = template.replace(/rounded-xl/g, `rounded-[${borderRadiusCSSValue}]`)
          .replace(/rounded-2xl/g, `rounded-[${borderRadiusCSSValue}]`)
          .replace(/rounded-3xl/g, `rounded-[${borderRadiusCSSValue}]`);
      }
    } else if (activeCodeType === 'css') {
      return `:root {
  --brand-primary: ${colors.primary};
  --brand-secondary: ${colors.secondary};
  --brand-accent: ${colors.accent};
  --brand-radius: ${borderRadiusCSSValue};
  --brand-shadow: ${shadowCSSValue};
}

/* Scoped variables */
.custom-component {
  border-radius: var(--brand-radius);
  box-shadow: var(--brand-shadow);
  transition: all 0.3s ease;
}`;
    }
    
    return template;
  }, [asset.codeTemplate, activeCodeType, colors, currentSettings.radius, borderRadiusCSSValue, shadowCSSValue]);

  const handleCopy = () => {
    navigator.clipboard.writeText(compiledCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFigmaSync = () => {
    const figmaPayload = JSON.stringify({
      componentId: asset.id,
      name: asset.name,
      variables: {
        primary: colors.primary,
        secondary: colors.secondary,
        accent: colors.accent,
        borderRadius: borderRadiusCSSValue,
        shadow: shadowCSSValue
      }
    }, null, 2);
    
    navigator.clipboard.writeText(figmaPayload);
    setFigmaSynced(true);
    setTimeout(() => setFigmaSynced(false), 2000);
  };

  const generateSVG = () => {
    const bg = currentSettings.darkMode ? '#090d16' : '#f9fafb';
    const text = currentSettings.darkMode ? '#ffffff' : '#111827';
    const radius = borderRadiusCSSValue;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <style>
    .title { font-family: sans-serif; font-size: 24px; font-weight: 800; fill: ${text}; }
    .subtitle { font-family: sans-serif; font-size: 14px; fill: #6b7280; }
    .primary-rect { fill: ${colors.primary}; rx: ${radius}; }
    .secondary-rect { fill: ${colors.secondary}; rx: ${radius}; }
    .accent-rect { fill: ${colors.accent}; rx: ${radius}; }
  </style>
  <rect width="100%" height="100%" fill="${bg}" />
  <rect x="50" y="50" width="700" height="500" rx="${radius}" fill="${currentSettings.darkMode ? '#111827' : '#ffffff'}" stroke="#374151" stroke-width="2"/>
  <text x="100" y="120" class="title">${asset.name}</text>
  <text x="100" y="155" class="subtitle">Customized via PaletteKit Brand System (${asset.category})</text>
  
  <rect x="100" y="220" width="200" height="150" class="primary-rect" />
  <rect x="330" y="220" width="370" height="60" class="secondary-rect" />
  <rect x="330" y="310" width="370" height="60" class="accent-rect" />
  
  <circle cx="150" cy="480" r="25" fill="${colors.primary}" opacity="0.8"/>
  <circle cx="210" cy="480" r="25" fill="${colors.secondary}" opacity="0.8"/>
  <circle cx="270" cy="480" r="25" fill="${colors.accent}" opacity="0.8"/>
</svg>`;
  };

  const triggerSvgDownload = () => {
    const svgStr = generateSVG();
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `palettekit-${asset.id}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const triggerPngDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = currentSettings.darkMode ? '#090d16' : '#f9fafb';
    ctx.fillRect(0, 0, 800, 600);

    ctx.fillStyle = currentSettings.darkMode ? '#111827' : '#ffffff';
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 2;
    const radius = currentSettings.radius === 'sm' ? 4 :
                   currentSettings.radius === 'md' ? 12 :
                   currentSettings.radius === 'lg' ? 24 :
                   currentSettings.radius === 'xl' ? 36 : 40;

    const drawRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    drawRoundRect(50, 50, 700, 500, radius);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = currentSettings.darkMode ? '#ffffff' : '#111827';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(asset.name, 100, 120);

    ctx.fillStyle = '#6b7280';
    ctx.font = '14px sans-serif';
    ctx.fillText(`Customized via PaletteKit Brand System (${asset.category})`, 100, 155);

    ctx.fillStyle = colors.primary;
    drawRoundRect(100, 220, 200, 150, radius);
    ctx.fill();

    ctx.fillStyle = colors.secondary;
    drawRoundRect(330, 220, 370, 60, radius);
    ctx.fill();

    ctx.fillStyle = colors.accent;
    drawRoundRect(330, 310, 370, 60, radius);
    ctx.fill();

    ctx.fillStyle = colors.primary;
    ctx.beginPath();
    ctx.arc(150, 480, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.secondary;
    ctx.beginPath();
    ctx.arc(210, 480, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(270, 480, 25, 0, Math.PI * 2);
    ctx.fill();

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `palettekit-${asset.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerPdfDownload = () => {
    const reportContent = `%PDF-1.5
%
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << >> /MediaBox [0 0 612 792] /Contents 4 0 R >>
endobj
4 0 obj
<< /Length 120 >>
stream
BT
/F1 18 Tf
50 700 Td
(PaletteKit Custom Component Report) Tj
/F2 12 Tf
0 -30 Td
(Asset Name: ${asset.name}) Tj
0 -20 Td
(Category: ${asset.category}) Tj
0 -20 Td
(Primary Color: ${colors.primary}) Tj
0 -20 Td
(Secondary Color: ${colors.secondary}) Tj
0 -20 Td
(Accent Color: ${colors.accent}) Tj
0 -20 Td
(Border Radius: ${currentSettings.radius}) Tj
0 -20 Td
(Theme Mode: ${currentSettings.darkMode ? 'Dark Mode' : 'Light Mode'}) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000015 00000 n 
0000000074 00000 n 
0000000143 00000 n 
0000000251 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
%%EOF`;

    const blob = new Blob([reportContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `palettekit-${asset.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const triggerFigmaDownload = () => {
    const schema = {
      editor: 'Figma',
      version: '1.0',
      type: 'PaletteKit Component Token Sync',
      component: {
        id: asset.id,
        name: asset.name,
        category: asset.category,
      },
      variables: {
        'primary-color': colors.primary,
        'secondary-color': colors.secondary,
        'accent-color': colors.accent,
        'border-radius': borderRadiusCSSValue,
        'shadow': shadowCSSValue,
        'dark-mode': currentSettings.darkMode
      }
    };

    const blob = new Blob([JSON.stringify(schema, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `palettekit-${asset.id}.fig`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFormatDownload = (format: 'SVG' | 'PNG' | 'PDF' | 'Figma') => {
    setDownloadDropdownOpen(false);

    if (asset.type === 'Premium') {
      setShowPaywall(true);
      return;
    }

    if (format === 'SVG') {
      triggerSvgDownload();
    } else if (format === 'PNG') {
      triggerPngDownload();
    } else if (format === 'PDF') {
      triggerPdfDownload();
    } else if (format === 'Figma') {
      triggerFigmaDownload();
    }
  };

  const getViewportWidth = () => {
    if (viewport === 'tablet') return 'max-w-[768px]';
    if (viewport === 'mobile') return 'max-w-[375px]';
    return 'max-w-full';
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 flex-1 w-full gap-8">
      
      {/* LEFT: Live Interactive Preview Canvas (8 cols) */}
      <div className="lg:col-span-8 flex flex-col gap-5">
        
        {/* Navigation back */}
        <div className="flex items-center justify-between">
          <Link href="/browse" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Back to UI Assets
          </Link>
          
          {/* Canvas Controls */}
          <div className="flex items-center gap-2 border border-white/5 bg-gray-900/40 p-1.5 rounded-2xl">
            {/* Viewports */}
            <button
              onClick={() => setViewport('desktop')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewport === 'desktop' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Desktop Viewport"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewport('tablet')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewport === 'tablet' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Tablet Viewport"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewport('mobile')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewport === 'mobile' ? 'bg-brand-primary text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Mobile Viewport"
            >
              <Phone className="w-4 h-4" />
            </button>
            
            <div className="w-px h-4 bg-white/10 mx-1"></div>
            
            {/* Theme Toggle */}
            <button
              onClick={() => {
                setSettings({ 
                  darkMode: !currentSettings.darkMode,
                  background: !currentSettings.darkMode ? '#030712' : '#f9fafb'
                });
              }}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white cursor-pointer transition-colors"
              title="Toggle Light/Dark Canvas Mode"
            >
              {currentSettings.darkMode ? <Sun className="w-4 h-4 text-brand-primary" /> : <Moon className="w-4 h-4 text-brand-secondary" />}
            </button>
            
            {/* Grid Toggle */}
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                showGrid ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Toggle Grid Lines"
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Canvas Display */}
        <div 
          className="flex-1 min-h-[500px] border border-white/5 rounded-3xl overflow-hidden relative flex items-center justify-center p-6 transition-all duration-500"
          style={{ backgroundColor: currentSettings.background }}
        >
          {/* Grid lines overlay */}
          {showGrid && (
            <div className="absolute inset-0 noise-bg opacity-30 pointer-events-none"></div>
          )}
          <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(var(--brand-primary-rgb),0.03),transparent_70%) pointer-events-none"></div>
          
          <div className={`w-full h-full flex items-center justify-center transition-all duration-300 ${getViewportWidth()}`}>
            
            {/* Inner dynamic variables applier */}
            <div 
              style={{
                '--brand-radius': borderRadiusCSSValue,
                '--brand-shadow': shadowCSSValue,
              } as React.CSSProperties}
              className={`preview-canvas-scope w-full flex items-center justify-center relative ${currentSettings.darkMode ? 'dark' : 'light'}`}
            >
              <AssetPreviewRenderer id={asset.id} />
            </div>
            
          </div>
        </div>

        {/* Exporter Code Panel */}
        <div className="p-6 border border-white/5 rounded-3xl bg-gray-900/10 glass space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Code className="w-4 h-4 text-brand-primary" /> Compiled Export Snippets
            </h3>
            
            <div className="flex border border-white/5 bg-gray-950/40 p-1 rounded-2xl text-[9px] font-bold">
              <button
                onClick={() => setActiveCodeType('tailwind-vars')}
                className={`px-3 py-1.5 rounded-xl cursor-pointer ${
                  activeCodeType === 'tailwind-vars' ? 'bg-brand-primary text-white shadow-glow-primary' : 'text-gray-400 hover:text-white'
                }`}
              >
                Tailwind Vars
              </button>
              <button
                onClick={() => setActiveCodeType('tailwind-hex')}
                className={`px-3 py-1.5 rounded-xl cursor-pointer ${
                  activeCodeType === 'tailwind-hex' ? 'bg-brand-primary text-white shadow-glow-primary' : 'text-gray-400 hover:text-white'
                }`}
              >
                Tailwind Hexes
              </button>
              <button
                onClick={() => setActiveCodeType('css')}
                className={`px-3 py-1.5 rounded-xl cursor-pointer ${
                  activeCodeType === 'css' ? 'bg-brand-primary text-white shadow-glow-primary' : 'text-gray-400 hover:text-white'
                }`}
              >
                CSS Overrides
              </button>
            </div>
          </div>

          <div className="relative bg-gray-950 rounded-2xl border border-white/5 overflow-hidden font-mono text-[11px] p-4 text-gray-300 max-h-[220px] overflow-y-auto">
            <pre className="whitespace-pre-wrap leading-relaxed">{compiledCode}</pre>
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded-lg border border-white/10 bg-gray-900/60 hover:bg-gray-900 text-gray-400 hover:text-white transition-all cursor-pointer"
              title="Copy Code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-brand-accent" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

      </div>

      {/* RIGHT: Customizer & Details Sidebar (4 cols) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Component Title & Designer metadata */}
        <div className="p-6 border border-white/5 rounded-3xl bg-gray-900/10 glass space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-brand-primary text-[10px] font-extrabold uppercase tracking-widest">{asset.category}</span>
              <Badge variant={asset.type === 'Free' ? 'accent' : 'secondary'} size="sm">{asset.type}</Badge>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight mt-1">{asset.name}</h2>
            <p className="text-gray-400 text-xs leading-relaxed">{asset.description}</p>
          </div>

          {/* Designer profile info */}
          <div className="flex items-center gap-3 p-3 bg-gray-950/40 rounded-2xl border border-white/5">
            <img src={designer.avatar} alt={designer.name} className="w-9 h-9 rounded-full border border-white/10" />
            <div>
              <h4 className="text-white font-bold text-xs">{designer.name}</h4>
              <span className="text-gray-500 text-[10px] font-semibold">{designer.role}</span>
            </div>
          </div>

          {/* Glowing tag pills */}
          <div className="space-y-2">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
              <Tag className="w-3 h-3" /> Asset Tags
            </label>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full text-[9px] font-bold text-gray-400 bg-white/5 border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Triggers */}
          <div className="flex gap-2 pt-2 relative">
            <button
              onClick={handleFigmaSync}
              className="flex-1 py-3.5 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary font-bold text-xs rounded-2xl border border-brand-primary/20 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.05)]"
            >
              <FigmaIcon className="w-4 h-4" />
              <span>{figmaSynced ? 'Variables Synced!' : 'Sync Figma'}</span>
            </button>
            
            <div className="relative">
              <button
                onClick={() => setDownloadDropdownOpen(!downloadDropdownOpen)}
                className="px-4 py-3.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-2xl border border-white/10 transition-all cursor-pointer flex items-center justify-center h-full"
                title="Choose download format"
              >
                <Download className="w-4 h-4" />
              </button>

              {downloadDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDownloadDropdownOpen(false)}></div>
                  <div className="absolute right-0 bottom-full mb-2 w-48 border border-white/10 rounded-2xl glass shadow-2xl z-50 p-2 text-left space-y-1 animate-fade-in-up">
                    <h5 className="text-[9px] font-bold text-gray-500 uppercase tracking-widest px-2 py-1">Select Format</h5>
                    <button
                      onClick={() => handleFormatDownload('SVG')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>SVG Vector</span>
                      <span className="text-[9px] font-semibold text-gray-500">.svg</span>
                    </button>
                    <button
                      onClick={() => handleFormatDownload('PNG')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>PNG Image</span>
                      <span className="text-[9px] font-semibold text-gray-500">.png</span>
                    </button>
                    <button
                      onClick={() => handleFormatDownload('PDF')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>PDF Document</span>
                      <span className="text-[9px] font-semibold text-gray-500">.pdf</span>
                    </button>
                    <button
                      onClick={() => handleFormatDownload('Figma')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-gray-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>Figma file</span>
                      <span className="text-[9px] font-semibold text-gray-500">.fig</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Reusable BrandCustomizer Component */}
        <div className="p-6 border border-white/5 rounded-3xl bg-gray-900/10 glass">
          <BrandCustomizer showTitle={true} />
        </div>

      </div>

      {/* Premium Paywall Modal */}
      {showPaywall && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-gray-950/80 backdrop-blur-sm animate-fade-in" onClick={() => setShowPaywall(false)}></div>
          <div className="w-full max-w-md p-8 border border-white/10 rounded-3xl glass bg-gray-950/95 shadow-2xl relative text-center space-y-6 animate-fade-in-up">
            
            {/* Lock Circle Icon */}
            <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary mx-auto shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.1)]">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-white tracking-tight">Unlock Premium Asset</h3>
              <p className="text-gray-400 text-xs leading-relaxed max-w-xs mx-auto">
                &ldquo;{asset.name}&rdquo; is part of our curated Pro collection. Upgrade your workspace to get unlimited vector exports, high-res PNG renders, and Figma variables sync.
              </p>
            </div>

            {/* Features Check List */}
            <div className="py-4 border-t border-b border-white/5 space-y-2.5 text-left text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                <span>Unlimited SVG, PNG & PDF downloads</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                <span>Interactive Figma files & variables export</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                <span>Access to 100+ premium layout components</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                <span>24/7 dedicated developer workspace support</span>
              </div>
            </div>

            {/* CTA Price block */}
            <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5">
              <div className="text-left">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">PaletteKit Pro</span>
                <h4 className="text-lg font-black text-white">$15<span className="text-xs text-gray-400 font-normal"> / month</span></h4>
              </div>
              <button 
                onClick={() => {
                  alert('Thank you for subscribing! Free trial activated.');
                  setShowPaywall(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 font-bold text-xs text-white cursor-pointer shadow-glow-primary transition-all duration-300 hover:scale-[1.02]"
              >
                Upgrade Now
              </button>
            </div>

            <button 
              onClick={() => setShowPaywall(false)}
              className="text-xs text-gray-500 hover:text-white transition-colors cursor-pointer block mx-auto"
            >
              Cancel & Continue Browsing
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
export default AssetDetailClient;
