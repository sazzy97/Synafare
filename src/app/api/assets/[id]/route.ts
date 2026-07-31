import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/utils/supabaseClient';
import { UI_ASSETS } from '@/data/assetsData';

const isLiveSupabase = typeof (supabase as any).from === 'function';

// Helper to compile SVG shapes and parameters optimized for Figma plugin imports
function injectFigmaMetadata(asset: any) {
  const primary = '#6366f1';
  const secondary = '#ec4899';
  const accent = '#06b6d4';
  const radius = '12px';
  
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="100%" height="100%" fill="#090d16" />
  <text x="30" y="45" font-family="sans-serif" font-size="14" font-weight="extrabold" fill="#ffffff">${asset.name}</text>
  <rect x="30" y="90" width="100" height="100" rx="12" fill="${primary}" />
  <rect x="150" y="90" width="100" height="100" rx="12" fill="${secondary}" />
  <rect x="270" y="90" width="100" height="100" rx="12" fill="${accent}" />
</svg>`;

  return {
    ...asset,
    figmaMetadata: {
      svgContent,
      previewUrl: `https://raw.githubusercontent.com/palettekit/assets/main/previews/${asset.id}.png`,
      variables: {
        primary,
        secondary,
        accent,
        borderRadius: radius
      },
      colorTokens: [
        { token: 'PrimaryColor', value: primary },
        { token: 'SecondaryColor', value: secondary },
        { token: 'AccentColor', value: accent }
      ]
    }
  };
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    if (isLiveSupabase) {
      const { data, error } = await (supabase as any)
        .from('assets')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        return NextResponse.json({ error: 'Asset not found in database.' }, { status: 404 });
      }
      
      const mapped = injectFigmaMetadata(data);
      return NextResponse.json({ asset: mapped });
    } else {
      const matched = UI_ASSETS.find((a) => a.id === id);
      if (!matched) {
        return NextResponse.json({ error: 'Asset not found in mock database.' }, { status: 404 });
      }
      
      const mapped = injectFigmaMetadata(matched);
      return NextResponse.json({ asset: mapped });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to retrieve asset details.' },
      { status: 500 }
    );
  }
}
