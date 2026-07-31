import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/utils/supabaseClient';

const isLiveSupabase = typeof (supabase as any).from === 'function';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'User ID parameter is required.' }, { status: 400 });
  }

  try {
    if (isLiveSupabase) {
      const { data, error } = await (supabase as any)
        .from('brands')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return NextResponse.json({ mock: false, brands: data });
    } else {
      return NextResponse.json({ mock: true, brands: [] });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to fetch brand kits.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const { 
      name, 
      logoUrl, 
      primaryColor, 
      secondaryColor, 
      accentColor, 
      typography, 
      radius, 
      shadowStyle,
      userId 
    } = payload;

    if (!userId || !name || !primaryColor) {
      return NextResponse.json({ error: 'User ID, brand name, and colors are required.' }, { status: 400 });
    }

    if (isLiveSupabase) {
      const { data, error } = await (supabase as any)
        .from('brands')
        .insert({
          user_id: userId,
          name,
          logo_url: logoUrl || '',
          primary_color: primaryColor,
          secondary_color: secondaryColor,
          accent_color: accentColor,
          typography: typography || 'Inter',
          radius: radius || 'md',
          shadow_style: shadowStyle || 'none'
        })
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ mock: false, brand: data });
    } else {
      return NextResponse.json({ mock: true, message: 'Mock save completed.' });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to save brand kit.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const userId = searchParams.get('userId');

  if (!id || !userId) {
    return NextResponse.json({ error: 'Brand ID and User ID are required.' }, { status: 400 });
  }

  try {
    if (isLiveSupabase) {
      const { error } = await (supabase as any)
        .from('brands')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);

      if (error) throw error;
      return NextResponse.json({ mock: false, success: true });
    } else {
      return NextResponse.json({ mock: true, success: true, message: 'Mock delete completed.' });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to delete brand kit.' },
      { status: 500 }
    );
  }
}
