'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, FolderHeart } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/ui/Button';
import { UI_ASSETS, UIAsset } from '@/data/assetsData';

const matchCollectionAsset = (collectionId: string, asset: UIAsset): boolean => {
  const n = asset.name.toLowerCase();
  if (collectionId === 'fintech') return asset.category === 'Dashboard' || asset.category === 'Pricing' || n.includes('finance') || n.includes('stat') || n.includes('wallet');
  if (collectionId === 'healthcare') return asset.category === 'Cards' || asset.category === 'Mobile UI' || n.includes('health') || n.includes('medical');
  if (collectionId === 'ai') return n.includes('ai') || n.includes('prompt') || n.includes('model') || n.includes('chatbot') || asset.category === 'Illustrations';
  if (collectionId === 'saas') return asset.category === 'Landing Pages' || asset.category === 'Dashboard' || asset.category === 'Hero';
  if (collectionId === 'real-estate') return n.includes('home') || n.includes('house') || n.includes('property') || n.includes('lease');
  if (collectionId === 'travel') return n.includes('travel') || n.includes('trip') || n.includes('flight') || n.includes('booking');
  if (collectionId === 'education') return n.includes('learn') || n.includes('course') || n.includes('class') || n.includes('education');
  if (collectionId === 'productivity') return n.includes('task') || n.includes('list') || n.includes('calendar') || n.includes('kanban');
  return false;
};

interface CollectionDef {
  id: string;
  name: string;
  description: string;
  cover: string;
  tags: string[];
  accentClass: string;
}

export default function CollectionsPage() {
  const collectionDefs: CollectionDef[] = [
    { id: 'saas', name: 'SaaS Platforms', description: 'Foundational UI elements for SaaS admin tools, dashboards, and onboarding workflows.', cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', tags: ['Admin Portal', 'B2B', 'SaaS'], accentClass: 'bg-brand-primary/8 text-brand-primary border-brand-primary/15' },
    { id: 'fintech', name: 'Fintech & Crypto', description: 'Data-dense pricing blocks, chart tables, transaction metrics, and digital wallet templates.', cover: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80', tags: ['Finance', 'Charts', 'Stripe-style'], accentClass: 'bg-brand-secondary/8 text-brand-secondary border-brand-secondary/15' },
    { id: 'ai', name: 'Artificial Intelligence', description: 'Prompt panels, chat boxes, and stylized grids for modern generative AI software.', cover: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80', tags: ['AI Prompt', 'Generative', 'Cyberpunk'], accentClass: 'bg-brand-accent/8 text-brand-accent border-brand-accent/15' },
    { id: 'healthcare', name: 'Healthcare & Biotech', description: 'Medical statistics, scheduling logs, patient portal cards, and legible doctor portals.', cover: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80', tags: ['Biotech', 'Patient Log', 'Clean UI'], accentClass: 'bg-brand-primary/8 text-brand-primary border-brand-primary/15' },
    { id: 'real-estate', name: 'Real Estate Catalog', description: 'Gallery showcases, map interfaces, filter lists, and cards optimized for home rentals.', cover: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80', tags: ['Listings', 'Leasing', 'Gallery'], accentClass: 'bg-brand-secondary/8 text-brand-secondary border-brand-secondary/15' },
    { id: 'travel', name: 'Travel & Itineraries', description: 'Visual itinerary charts, booking guides, flight tables, and map UI for travel software.', cover: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80', tags: ['Adventure', 'Booking', 'Explore'], accentClass: 'bg-brand-accent/8 text-brand-accent border-brand-accent/15' },
    { id: 'education', name: 'Education & LMS', description: 'LMS progress boards, course listings, visual test layouts, and quizzes for remote classrooms.', cover: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80', tags: ['E-Learning', 'LMS', 'Academy'], accentClass: 'bg-brand-primary/8 text-brand-primary border-brand-primary/15' },
    { id: 'productivity', name: 'Productivity & Kanban', description: 'Kanban widgets, visual calendars, task schedulers, and check-list panels for organizer tools.', cover: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80', tags: ['Kanban', 'Calendar UI', 'Scheduler'], accentClass: 'bg-brand-secondary/8 text-brand-secondary border-brand-secondary/15' },
  ];

  const processedCollections = useMemo(() => {
    return collectionDefs.map((def) => {
      const matching = UI_ASSETS.filter((asset) => matchCollectionAsset(def.id, asset));
      return { ...def, count: matching.length, previews: matching.slice(0, 3) };
    });
  }, []);

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-white min-h-screen">

        {/* Page Header */}
        <div className="border-b border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.15em] flex items-center gap-1.5">
                <span className="w-4 h-px bg-brand-primary inline-block" />
                Curated Bundles
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                UI{' '}
                <em className="not-italic text-brand-primary">Collections</em>
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Discover groups of components organized for different industries and design layouts. Personalize and export them seamlessly.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processedCollections.map((col) => (
              <Link
                key={col.id}
                href={`/browse?collection=${col.id}`}
                className="group flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden hover:border-gray-200 hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 text-left"
              >
                {/* Cover image */}
                <div className="h-44 w-full relative overflow-hidden bg-gray-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent z-10" />
                  <img
                    src={col.cover}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                  />
                  {/* Asset count badge */}
                  <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-xl bg-white border border-gray-200 shadow-sm text-[10px] font-bold text-gray-600 flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-brand-primary" />
                    {col.count} Assets
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-brand-primary transition-colors flex items-center gap-1.5">
                      {col.name}
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{col.description}</p>
                  </div>

                  {/* Preview thumbnails */}
                  {col.previews.length > 0 && (
                    <div className="grid grid-cols-3 gap-2">
                      {col.previews.map((p) => (
                        <div
                          key={p.id}
                          className="p-2.5 bg-gray-50 border border-gray-100 rounded-xl text-[9px] text-gray-400 flex flex-col justify-between h-14"
                        >
                          <span className="font-bold text-gray-700 truncate text-[10px]">{p.name}</span>
                          <span className="text-[8px] uppercase font-bold text-brand-primary truncate">{p.category}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100">
                    {col.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${col.accentClass}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom banner */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-3xl bg-gray-50 border border-gray-100">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/15 flex items-center justify-center text-brand-primary flex-shrink-0">
                <FolderHeart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Build Custom Collections</h3>
                <p className="text-gray-400 text-xs mt-0.5 max-w-xs">
                  Bookmark your favorite customized assets and package them into personal export folders.
                </p>
              </div>
            </div>
            <Link href="/browse">
              <Button variant="primary" size="sm">
                Browse All Assets
              </Button>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
