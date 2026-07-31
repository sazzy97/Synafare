import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/utils/supabaseClient';
import { UI_ASSETS, UIAsset } from '@/data/assetsData';

const isLiveSupabase = typeof (supabase as any).from === 'function';

// Programmatic filter logic to map UIAssets to collection definitions
const matchCollectionAsset = (collectionId: string, asset: UIAsset): boolean => {
  const nameLower = asset.name.toLowerCase();
  
  if (collectionId === 'fintech') {
    return (
      asset.category === 'Dashboard' ||
      asset.category === 'Pricing' ||
      nameLower.includes('finance') ||
      nameLower.includes('stat') ||
      nameLower.includes('price') ||
      nameLower.includes('wallet') ||
      nameLower.includes('crypto')
    );
  }
  if (collectionId === 'healthcare') {
    return (
      asset.category === 'Cards' ||
      asset.category === 'Mobile UI' ||
      nameLower.includes('health') ||
      nameLower.includes('heart') ||
      nameLower.includes('pulse') ||
      nameLower.includes('medical') ||
      nameLower.includes('schedule') ||
      nameLower.includes('doctor')
    );
  }
  if (collectionId === 'ai') {
    return (
      nameLower.includes('ai') ||
      nameLower.includes('generate') ||
      nameLower.includes('prompt') ||
      nameLower.includes('model') ||
      nameLower.includes('chatbot') ||
      nameLower.includes('smart') ||
      nameLower.includes('automation') ||
      asset.category === 'Illustrations'
    );
  }
  if (collectionId === 'saas') {
    return (
      asset.category === 'Landing Pages' ||
      asset.category === 'Dashboard' ||
      asset.category === 'Hero'
    );
  }
  if (collectionId === 'real-estate') {
    return (
      nameLower.includes('home') ||
      nameLower.includes('house') ||
      nameLower.includes('map') ||
      nameLower.includes('filter') ||
      nameLower.includes('grid') ||
      nameLower.includes('card') ||
      nameLower.includes('property') ||
      nameLower.includes('lease')
    );
  }
  if (collectionId === 'travel') {
    return (
      nameLower.includes('travel') ||
      nameLower.includes('trip') ||
      nameLower.includes('flight') ||
      nameLower.includes('map') ||
      nameLower.includes('explore') ||
      nameLower.includes('booking') ||
      nameLower.includes('destination') ||
      nameLower.includes('weather')
    );
  }
  if (collectionId === 'education') {
    return (
      nameLower.includes('learn') ||
      nameLower.includes('course') ||
      nameLower.includes('class') ||
      nameLower.includes('progress') ||
      nameLower.includes('timeline') ||
      nameLower.includes('quiz') ||
      nameLower.includes('grade') ||
      nameLower.includes('education')
    );
  }
  if (collectionId === 'productivity') {
    return (
      nameLower.includes('task') ||
      nameLower.includes('list') ||
      nameLower.includes('calendar') ||
      nameLower.includes('kanban') ||
      nameLower.includes('schedule') ||
      nameLower.includes('todo') ||
      nameLower.includes('note') ||
      nameLower.includes('folder')
    );
  }
  return false;
};

const defaultCollections = [
  {
    id: 'saas',
    name: 'SaaS Platforms',
    description: 'Foundational UI elements designed for SaaS admin tools, dashboard lists, status checks, and onboarding workflows.',
    cover_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    tags: ['Admin Portal', 'B2B Analytics', 'SaaS Theme']
  },
  {
    id: 'fintech',
    name: 'Fintech & Crypto',
    description: 'Sleek, secure, and data-dense pricing blocks, chart tables, transaction metrics, and digital wallet templates.',
    cover_url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
    tags: ['Finance', 'Charts', 'Stripe style']
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    description: 'Interactive generation prompt panels, chat boxes, and stylized glow grids for modern generative AI software.',
    cover_url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80',
    tags: ['AI Prompt', 'Generative API', 'Cyberpunk']
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Biotech',
    description: 'Clean medical statistics, scheduling logs, patient portal cards, and highly legible doctor portals.',
    cover_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    tags: ['Biotech', 'Patient Log', 'Clean UI']
  },
  {
    id: 'real-estate',
    name: 'Real Estate Catalog',
    description: 'Gallery showcase blocks, map interfaces, dynamic filter lists, and card outlines optimized for home rentals.',
    cover_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
    tags: ['Broker Grid', 'Leasing info', 'Gallery']
  },
  {
    id: 'travel',
    name: 'Travel & Itineraries',
    description: 'Visual itinerary charts, booking guides, flight tables, and map guidelines for travel software.',
    cover_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
    tags: ['Adventure', 'Booking API', 'Explore Map']
  },
  {
    id: 'education',
    name: 'Education & LMS',
    description: 'LMS progress boards, course listings, visual test layouts, and digital quizzes built for remote classrooms.',
    cover_url: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80',
    tags: ['E-Learning', 'LMS progress', 'Academy']
  },
  {
    id: 'productivity',
    name: 'Productivity & Kanban',
    description: 'Interactive Kanban widgets, visual calendars, tasks schedulers, and check-list panels for organizer tools.',
    cover_url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
    tags: ['Kanban Board', 'Calendar UI', 'Scheduler']
  }
];

export async function GET(request: NextRequest) {
  try {
    if (isLiveSupabase) {
      const { data: collections, error } = await (supabase as any)
        .from('collections')
        .select('*');

      if (error) throw error;

      const resolved = collections.map((col: any) => {
        // Dynamic counts fallback using seed matching
        const matching = UI_ASSETS.filter((a) => matchCollectionAsset(col.id, a));
        return {
          ...col,
          count: matching.length,
          previews: matching.slice(0, 3)
        };
      });

      return NextResponse.json({ collections: resolved });
    } else {
      const processed = defaultCollections.map((col) => {
        const matching = UI_ASSETS.filter((a) => matchCollectionAsset(col.id, a));
        return {
          ...col,
          count: matching.length,
          previews: matching.slice(0, 3)
        };
      });
      return NextResponse.json({ collections: processed });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to retrieve collections.' },
      { status: 500 }
    );
  }
}
