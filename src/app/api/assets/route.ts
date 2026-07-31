import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/utils/supabaseClient';
import { UI_ASSETS, UIAsset } from '@/data/assetsData';
import { semanticSearch } from '@/utils/semanticSearch';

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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'All';
  const type = searchParams.get('type') || 'All';
  const sort = searchParams.get('sort') || 'popular';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '12', 10);
  
  const offset = (page - 1) * limit;

  try {
    if (isLiveSupabase) {
      // 1. DYNAMIC SEMANTIC AI SEARCH FOR LIVE DATABASE
      if (q) {
        let query = (supabase as any).from('assets').select('*');
        
        if (category !== 'All') {
          query = query.eq('category_id', category);
        }
        if (type !== 'All') {
          query = query.eq('type', type);
        }

        const { data, error } = await query;
        if (error) throw error;

        // Map schema properties
        const uiAssets = (data || []).map((dbItem: any) => ({
          id: dbItem.id,
          name: dbItem.name,
          category: dbItem.category_id,
          description: dbItem.description || '',
          type: dbItem.type || 'Free',
          popularity: dbItem.popularity || 0,
          codeTemplate: dbItem.code_template,
          createdAt: dbItem.created_at
        }));

        // Execute semantic vector matching
        const searchResults = semanticSearch(q, uiAssets);
        const total = searchResults.length;
        const totalPages = Math.ceil(total / limit) || 1;
        const paginated = searchResults.slice(offset, offset + limit).map(injectFigmaMetadata);

        return NextResponse.json({
          assets: paginated,
          total,
          page,
          totalPages
        });
      }

      // Default: SQL Paginated Query (no active search parameters)
      let query = (supabase as any).from('assets').select('*', { count: 'exact' });

      if (category !== 'All') {
        query = query.eq('category_id', category);
      }

      if (type !== 'All') {
        query = query.eq('type', type);
      }

      if (sort === 'popular') {
        query = query.order('popularity', { ascending: false });
      } else if (sort === 'newest') {
        query = query.order('created_at', { ascending: false });
      } else if (sort === 'free-first') {
        query = query.order('type', { ascending: true }).order('popularity', { ascending: false });
      } else if (sort === 'premium-first') {
        query = query.order('type', { ascending: false }).order('popularity', { ascending: false });
      }

      const { data, count, error } = await query.range(offset, offset + limit - 1);
      if (error) throw error;

      const total = count || 0;
      const totalPages = Math.ceil(total / limit) || 1;
      const mappedData = (data || []).map(injectFigmaMetadata);

      return NextResponse.json({
        assets: mappedData,
        total,
        page,
        totalPages
      });

    } else {
      // 2. STATIC MOCK DATABASE SEMANTIC SEARCH
      let items = [...UI_ASSETS];

      if (category !== 'All') {
        items = items.filter((asset) => asset.category === category);
      }

      if (type !== 'All') {
        items = items.filter((asset) => asset.type === type);
      }

      if (q) {
        items = semanticSearch(q, items);
      } else {
        // Apply default sort if not searching semantically
        items.sort((a, b) => {
          if (sort === 'popular') {
            return b.popularity - a.popularity;
          }
          if (sort === 'newest') {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          }
          if (sort === 'free-first') {
            if (a.type === 'Free' && b.type !== 'Free') return -1;
            if (a.type !== 'Free' && b.type === 'Free') return 1;
            return b.popularity - a.popularity;
          }
          if (sort === 'premium-first') {
            if (a.type === 'Premium' && b.type !== 'Premium') return -1;
            if (a.type !== 'Premium' && b.type === 'Premium') return 1;
            return b.popularity - a.popularity;
          }
          return 0;
        });
      }

      const total = items.length;
      const totalPages = Math.ceil(total / limit) || 1;
      const paginatedItems = items.slice(offset, offset + limit).map(injectFigmaMetadata);

      return NextResponse.json({
        assets: paginatedItems,
        total,
        page,
        totalPages
      });
    }

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to retrieve assets.' },
      { status: 500 }
    );
  }
}
