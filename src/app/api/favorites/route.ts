import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/utils/supabaseClient';
import { UI_ASSETS } from '@/data/assetsData';

const isLiveSupabase = typeof (supabase as any).from === 'function';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'User ID is required.' }, { status: 400 });
  }

  try {
    if (isLiveSupabase) {
      const { data, error } = await (supabase as any)
        .from('favorites')
        .select('asset_id, assets:assets(*)')
        .eq('user_id', userId);

      if (error) throw error;
      
      const assets = data.map((item: any) => item.assets).filter(Boolean);
      return NextResponse.json({ favorites: assets });
    } else {
      return NextResponse.json({ favorites: [] });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to fetch favorites.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, assetId } = await request.json();

    if (!userId || !assetId) {
      return NextResponse.json({ error: 'User ID and Asset ID are required.' }, { status: 400 });
    }

    if (isLiveSupabase) {
      const { data, error } = await (supabase as any)
        .from('favorites')
        .insert({ user_id: userId, asset_id: assetId })
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ success: true, favorite: data });
    } else {
      return NextResponse.json({ success: true, message: 'Mock save complete.' });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to save favorite.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const assetId = searchParams.get('assetId');

  if (!userId || !assetId) {
    return NextResponse.json({ error: 'User ID and Asset ID are required.' }, { status: 400 });
  }

  try {
    if (isLiveSupabase) {
      const { error } = await (supabase as any)
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('asset_id', assetId);

      if (error) throw error;
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: true, message: 'Mock delete complete.' });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to remove favorite.' },
      { status: 500 }
    );
  }
}
