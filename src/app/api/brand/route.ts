import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/utils/supabaseClient';

const isLiveSupabase = typeof (supabase as any).from === 'function';

// Default fallback brand kit variables
const defaultBrand = {
  name: 'Default Brand',
  primary_color: '#6366f1',
  secondary_color: '#ec4899',
  accent_color: '#06b6d4',
  typography: 'Inter',
  radius: 'md',
  shadow_style: 'glow'
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  let brand = defaultBrand;

  try {
    if (userId && isLiveSupabase) {
      const { data, error } = await (supabase as any)
        .from('brands')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1);

      if (!error && data && data.length > 0) {
        brand = data[0];
      }
    }

    const radiusMap = { sm: 4, md: 12, lg: 24, xl: 36, full: 9999 };
    const radiusPx = radiusMap[brand.radius as keyof typeof radiusMap] || 12;

    const figmaPayload = {
      brandName: brand.name,
      variables: {
        primaryColor: brand.primary_color,
        secondaryColor: brand.secondary_color,
        accentColor: brand.accent_color,
        typography: brand.typography,
        borderRadius: `${radiusPx}px`,
        shadowStyle: brand.shadow_style
      },
      figmaTokens: {
        colorTokens: [
          { name: 'Brand/Primary', type: 'COLOR', value: brand.primary_color },
          { name: 'Brand/Secondary', type: 'COLOR', value: brand.secondary_color },
          { name: 'Brand/Accent', type: 'COLOR', value: brand.accent_color },
          { name: 'Brand/Background', type: 'COLOR', value: '#030712' }
        ],
        numberTokens: [
          { name: 'Brand/BorderRadius', type: 'FLOAT', value: radiusPx }
        ]
      }
    };

    return NextResponse.json(figmaPayload);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to resolve Figma brand metadata.' },
      { status: 500 }
    );
  }
}
