import { NextRequest, NextResponse } from 'next/server';
import { UI_ASSETS, UIAsset } from '@/data/assetsData';
import { supabase } from '@/utils/supabaseClient';
import { semanticSearch } from '@/utils/semanticSearch';

const isLiveSupabase = typeof (supabase as any).from === 'function';

// Helper to compile SVG shapes and parameters optimized for Figma plugin imports
function compileSvgForFigma(asset: UIAsset, primary: string, secondary: string, accent: string, radius: string): string {
  let shapes = '';
  if (asset.category === 'Buttons') {
    shapes = `
      <rect x="30" y="100" width="150" height="44" rx="${radius}" fill="${primary}" />
      <text x="75" y="126" font-family="sans-serif" font-size="12" font-weight="bold" fill="#ffffff">Action Trigger</text>
      
      <rect x="200" y="100" width="150" height="44" rx="${radius}" fill="none" stroke="${secondary}" stroke-width="2" />
      <text x="250" y="126" font-family="sans-serif" font-size="12" font-weight="bold" fill="${secondary}">Ghost Option</text>
    `;
  } else if (asset.category === 'Cards') {
    shapes = `
      <rect x="30" y="90" width="340" height="150" rx="${radius}" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
      <circle cx="70" cy="140" r="22" fill="${primary}" />
      <rect x="110" y="125" width="160" height="12" rx="4" fill="${secondary}" />
      <rect x="110" y="145" width="220" height="8" rx="3" fill="${accent}" />
    `;
  } else if (asset.category === 'Pricing') {
    shapes = `
      <rect x="30" y="90" width="160" height="170" rx="${radius}" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
      <text x="50" y="130" font-family="sans-serif" font-size="12" font-weight="bold" fill="#94a3b8">STARTER</text>
      <text x="50" y="160" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff">$0</text>
      <rect x="50" y="190" width="120" height="30" rx="${radius}" fill="${secondary}" />

      <rect x="210" y="90" width="160" height="170" rx="${radius}" fill="#0f172a" stroke="${primary}" stroke-width="2" />
      <text x="230" y="130" font-family="sans-serif" font-size="12" font-weight="bold" fill="${primary}">BUSINESS</text>
      <text x="230" y="160" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff">$29</text>
      <rect x="230" y="190" width="120" height="30" rx="${radius}" fill="${primary}" />
    `;
  } else {
    shapes = `
      <rect x="30" y="90" width="100" height="100" rx="${radius}" fill="${primary}" />
      <rect x="150" y="90" width="100" height="100" rx="${radius}" fill="${secondary}" />
      <rect x="270" y="90" width="100" height="100" rx="${radius}" fill="${accent}" />
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="100%" height="100%" fill="#090d16" />
  <text x="30" y="45" font-family="sans-serif" font-size="14" font-weight="extrabold" fill="#ffffff">${asset.name}</text>
  <text x="30" y="65" font-family="sans-serif" font-size="9" font-weight="bold" fill="#64748b" letter-spacing="1.5">${asset.category.toUpperCase()}</text>
  ${shapes}
</svg>`;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  
  // Custom styling presets passed by the plugin
  const primary = searchParams.get('primary') || '#6366f1';
  const secondary = searchParams.get('secondary') || '#ec4899';
  const accent = searchParams.get('accent') || '#06b6d4';
  const radiusVal = searchParams.get('radius') || '12px';

  try {
    let matchedAssets: UIAsset[] = [];

    if (isLiveSupabase) {
      const { data, error } = await (supabase as any).from('assets').select('*');
      if (error) throw error;
      
      // Map schema variables from DB back to UIAsset properties
      matchedAssets = (data || []).map((dbItem: any) => ({
        id: dbItem.id,
        name: dbItem.name,
        category: dbItem.category_id,
        description: dbItem.description || '',
        type: dbItem.type || 'Free',
        popularity: dbItem.popularity || 0,
        codeTemplate: dbItem.code_template,
        createdAt: dbItem.created_at
      }));
    } else {
      matchedAssets = [...UI_ASSETS];
    }

    // Apply Semantic search vectors ranking
    if (q) {
      matchedAssets = semanticSearch(q, matchedAssets);
    }

    const figmaOptimized = matchedAssets.map((asset) => {
      return {
        id: asset.id,
        name: asset.name,
        category: asset.category,
        description: asset.description,
        type: asset.type,
        figmaMetadata: {
          svgContent: compileSvgForFigma(asset, primary, secondary, accent, radiusVal),
          previewUrl: `https://raw.githubusercontent.com/palettekit/assets/main/previews/${asset.id}.png`,
          variables: {
            primary,
            secondary,
            accent,
            borderRadius: radiusVal
          },
          colorTokens: [
            { token: 'PrimaryColor', value: primary },
            { token: 'SecondaryColor', value: secondary },
            { token: 'AccentColor', value: accent }
          ]
        }
      };
    });

    return NextResponse.json({ assets: figmaOptimized });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Figma search failed.' },
      { status: 500 }
    );
  }
}
