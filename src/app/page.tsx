'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Palette,
  ArrowRight,
  Star,
  Check,
  CheckCircle,
  Play,
  ArrowUpRight,
  X,
  MousePointer2,
  Download,
  FileCode,
  Gauge,
  Library,
  RefreshCw,
  Box,
  PaintBucket,
} from 'lucide-react';
import { useBrandColors } from '@/context/BrandColorContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/ui/Button';
import { AssetPreviewRenderer } from '@/components/AssetPreviewRenderer';
import { UI_ASSETS } from '@/data/assetsData';
import { Badge } from '@/components/ui/Badge';
import { BrandCustomizer } from '@/components/BrandCustomizer';

export default function HomePage() {
  const { colors, applyPreset, setColors } = useBrandColors();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showDemoVideo, setShowDemoVideo] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  // ── Data ────────────────────────────────────────────────────────────────────

  const stats = [
    { value: '12,400+', label: 'UI Assets' },
    { value: '52K+',    label: 'Designers' },
    { value: '6',       label: 'Frameworks' },
    { value: '99.9%',   label: 'Uptime' },
  ];

  const features = [
    {
      icon: <MousePointer2 className="w-5 h-5" />,
      color: 'brand-primary',
      label: 'Real-time Preview',
      description: 'Every color change you make in the customizer is instantly reflected across all components — no refresh needed.',
    },
    {
      icon: <PaintBucket className="w-5 h-5" />,
      color: 'brand-secondary',
      label: 'Brand Token System',
      description: 'Inject your exact hex values into a structured CSS variable architecture that Tailwind, Figma, and React all understand.',
    },
    {
      icon: <FileCode className="w-5 h-5" />,
      color: 'brand-accent',
      label: 'Clean Code Export',
      description: 'Copy production-ready JSX and CSS that drop straight into any Next.js, Vite, or Astro project without extra wrappers.',
    },
    {
      icon: <Box className="w-5 h-5" />,
      color: 'brand-primary',
      label: 'Figma Sync',
      description: 'Push your PaletteKit tokens to Figma Local Variables in one click, keeping your designs and code always in lockstep.',
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      color: 'brand-secondary',
      label: 'Accessibility Built-in',
      description: 'Every component ships with WCAG AA contrast validation baked in. See your contrast score update live as you customize.',
    },
    {
      icon: <RefreshCw className="w-5 h-5" />,
      color: 'brand-accent',
      label: 'Weekly Drops',
      description: 'New assets ship every week — from fintech dashboards to AI interfaces. Pro members get early access before the library.',
    },
  ];

  const steps = [
    {
      num: '01',
      icon: <Library className="w-5 h-5 text-brand-primary" />,
      title: 'Browse the Library',
      description: 'Explore thousands of production-ready UI components organized into collections by product vertical — fintech, SaaS, real estate, and more.',
    },
    {
      num: '02',
      icon: <PaintBucket className="w-5 h-5 text-brand-secondary" />,
      title: 'Inject Your Brand',
      description: 'Enter your hex values or select a preset palette. Watch every button, card, and chart shift to your exact brand colors instantly.',
    },
    {
      num: '03',
      icon: <Download className="w-5 h-5 text-brand-accent" />,
      title: 'Export & Ship',
      description: 'Copy clean React/Tailwind snippets, raw CSS variables, or sync directly to Figma. Drop them into your project and ship.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Senior UI Designer, Vercel',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
      quote: "PaletteKit saves me hours of design iteration. I feed my client's hex values in, see everything recolor instantly, and export directly to Figma variables. It's become essential.",
      rating: 5,
    },
    {
      name: 'David Kojo',
      role: 'Lead Frontend Engineer, Stripe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
      quote: "The CSS variable output is structured and clean. It integrates with our Tailwind config without any bundle bloat. I was shipping it into production within an hour of signing up.",
      rating: 5,
    },
    {
      name: 'Elena Rostova',
      role: 'Product Designer, Framer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
      quote: 'An aesthetically beautiful library that works as advertised. The real-time customizer feels like magic. It is now part of every agency project we scaffold.',
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: 'How do brand colors apply to assets?',
      answer: 'PaletteKit uses CSS custom properties that sync with Tailwind arbitrary utility classes. When you update colors in the customizer, changes compile instantly in the DOM — no page reload required.',
    },
    {
      question: 'Can I copy these directly into my Figma files?',
      answer: 'Yes. PaletteKit exports Figma-compatible variable definitions. With the Pro variables exporter, colors align directly to Figma Local Variables so design tokens carry over seamlessly.',
    },
    {
      question: 'What frameworks are supported?',
      answer: 'Our exporter generates clean React JSX with Tailwind classes, vanilla HTML+Tailwind, and raw CSS variable blocks — compatible with Next.js, Vite, Astro, and standard layouts.',
    },
    {
      question: 'Is there a commercial limit on the Free tier?',
      answer: 'The Free tier is MIT-licensed, covering personal and commercial use. Advanced collections, Figma syncing, and bulk variables compiling require a Professional subscription.',
    },
  ];

  const logos = ['Vercel', 'Stripe', 'Linear', 'Framer', 'Figma', 'Notion'];

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-white">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center overflow-hidden">
          {/* Subtle background tint */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/[0.04] via-transparent to-brand-secondary/[0.03] pointer-events-none" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/[0.05] rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/4" />

          {/* Left — copy */}
          <div className="relative space-y-8 animate-fade-in-up">
            {/* Pill badge */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/8 border border-brand-primary/20 text-brand-primary text-xs font-bold tracking-wide">
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-primary" />
              </span>
              Now with Figma Variable Sync
            </span>

            <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-[1.08] tracking-tight">
              UI components that{' '}
              <span className="relative inline-block">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
                  adapt
                </span>
              </span>
              {' '}to your brand.
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
              Browse thousands of editable UI assets. Drop in your brand colors, watch every component update instantly, then export clean production code or Figma tokens.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/browse">
                <Button variant="primary" size="lg" className="flex items-center gap-2 group shadow-glow-primary cursor-pointer">
                  Browse Assets <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <button
                onClick={() => setShowDemoVideo(true)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-semibold text-gray-700 rounded-2xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer shadow-sm"
              >
                <span className="w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <Play className="w-3 h-3 text-brand-primary fill-current" />
                </span>
                Watch Demo
              </button>
            </div>

            {/* Social proof micro row */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {['photo-1494790108377-be9c29b29330', 'photo-1507003211169-0a1dd7228f2d', 'photo-1534528741775-53994a69daeb'].map((id, i) => (
                  <img key={i} src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=40&q=80`} alt="User" className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-amber-400 fill-current" />)}
                </div>
                <span className="text-xs text-gray-400 font-medium">Loved by 52,000+ designers</span>
              </div>
            </div>
          </div>

          {/* Right — browser mockup */}
          <div className="relative animate-fade-in-up [animation-delay:150ms] animate-float">
            {/* Card */}
            <div className="relative bg-white rounded-3xl border border-gray-200 shadow-[0_8px_40px_rgba(0,0,0,0.10)] overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5 bg-gray-50/80">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="px-5 py-1 rounded-lg bg-white border border-gray-200 text-[10px] font-mono text-gray-400 select-none shadow-sm">
                  palettekit.com/preview
                </div>
                <div className="w-12" />
              </div>

              {/* Asset preview content */}
              <div className="p-6 space-y-5 noise-bg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-gray-700">Component Preview</span>
                  <span className="text-[10px] text-brand-primary font-bold bg-brand-primary/8 px-2 py-0.5 rounded-full">Live</span>
                </div>
                <div className="rounded-2xl border border-gray-100 bg-white p-4 flex items-center justify-center min-h-[140px] shadow-sm">
                  <AssetPreviewRenderer id="btn-neon-pulse" />
                </div>

                {/* Stat pills */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-gray-100 bg-white shadow-sm">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold block">Contrast Score</span>
                    <h4 className="text-base font-black text-gray-900 mt-1 flex items-baseline gap-1">
                      9.4 <span className="text-[10px] text-brand-accent font-bold">Pass AAA</span>
                    </h4>
                  </div>
                  <div className="p-3.5 rounded-xl border border-gray-100 bg-white shadow-sm">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold block">Export Size</span>
                    <h4 className="text-base font-black text-gray-900 mt-1 flex items-baseline gap-1">
                      1.4kb <span className="text-[10px] text-brand-primary font-bold">Gzipped</span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-4 -left-8 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-brand-accent" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-800">Token exported</p>
                <p className="text-[10px] text-gray-400">CSS vars copied to clipboard</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── DEMO VIDEO MODAL ─────────────────────────────────────────────── */}
        {showDemoVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm animate-fade-in-up">
            <div className="w-full max-w-3xl border border-gray-200 rounded-3xl overflow-hidden bg-white shadow-2xl p-4 relative">
              <button
                onClick={() => setShowDemoVideo(false)}
                className="absolute top-4 right-4 p-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-video w-full rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20">
                  <Play className="w-6 h-6 fill-current" />
                </div>
                <h3 className="text-gray-900 font-bold">PaletteKit Demonstration</h3>
                <p className="text-gray-400 text-xs max-w-md text-center leading-relaxed">
                  Learn how to load Figma frames, inject variables, validate contrast, and deploy Tailwind modules into production projects in under 3 minutes.
                </p>
                <Button variant="outline" size="sm" onClick={() => setShowDemoVideo(false)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── LOGO CLOUD ───────────────────────────────────────────────────── */}
        <section className="border-y border-gray-100 bg-gray-50/60 py-12">
          <div className="max-w-7xl mx-auto px-6 space-y-6 text-center">
            <span className="text-gray-400 text-[11px] font-bold uppercase tracking-widest select-none">
              Trusted by designers &amp; engineers at
            </span>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
              {logos.map((logo) => (
                <span
                  key={logo}
                  className="text-gray-300 font-black tracking-tight text-base select-none hover:text-gray-500 transition-colors duration-300 cursor-default"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS BAR ────────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100 border border-gray-100 rounded-3xl overflow-hidden bg-white shadow-sm">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center py-10 px-6 hover:bg-gray-50/80 transition-colors">
                <span className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">{s.value}</span>
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-2">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURES GRID ────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="text-center space-y-3 mb-14">
            <span className="section-label">Platform Features</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
              Everything you need to ship<br className="hidden md:block" /> branded components faster
            </h2>
            <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
              PaletteKit is built around a single idea: your brand colors should flow from design to code without friction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group p-7 rounded-3xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-[0_4px_24px_rgba(0,0,0,0.07)] transition-all duration-300 space-y-4"
              >
                <div className={`w-10 h-10 rounded-2xl bg-${f.color}/10 border border-${f.color}/20 flex items-center justify-center text-${f.color} group-hover:scale-105 transition-transform`}>
                  {f.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-gray-900">{f.label}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS — alternating split ─────────────────────────────── */}
        <section className="bg-gray-50 border-y border-gray-100 py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 space-y-6 mb-16 text-center">
            <span className="section-label">Workflow</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">How PaletteKit works</h2>
            <p className="text-gray-400 text-base max-w-lg mx-auto">
              From browsing to deployment in three clean steps.
            </p>
          </div>

          <div className="max-w-7xl mx-auto px-6 space-y-8">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20 bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-sm hover:shadow-md transition-shadow`}
                >
                  {/* Text block */}
                  <div className="flex-1 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="text-5xl font-black text-gray-100 tracking-tight font-mono select-none">{step.num}</span>
                      <div className="w-9 h-9 rounded-xl bg-brand-primary/8 border border-brand-primary/15 flex items-center justify-center">
                        {step.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                    <Link href="/browse">
                      <Button variant="outline" size="sm" className="mt-2 flex items-center gap-1 w-fit">
                        Learn more <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>

                  {/* Visual block */}
                  <div className="flex-1 rounded-2xl border border-gray-100 bg-gray-50 noise-bg flex items-center justify-center min-h-[200px] md:min-h-[240px] w-full">
                    <div className="text-center space-y-3 p-8">
                      <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary mx-auto">
                        {step.icon}
                      </div>
                      <p className="text-sm text-gray-400 font-medium">{step.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── POPULAR ASSETS ───────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24 space-y-12">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
            <div className="space-y-2">
              <span className="section-label">Top Downloads</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Popular Assets</h2>
              <p className="text-gray-400 text-sm max-w-md">
                Customize brand colors using the panel below — watch these cards update live.
              </p>
            </div>
            <Link href="/browse">
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                View All 100+ <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UI_ASSETS.slice(0, 3).map((asset) => (
              <div
                key={asset.id}
                className="group relative flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden hover:border-gray-200 hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-400"
              >
                <div className="aspect-video relative flex items-center justify-center p-6 bg-gray-50 border-b border-gray-100 noise-bg">
                  <div className="scale-95 group-hover:scale-[1.02] transition-transform duration-500">
                    <AssetPreviewRenderer id={asset.id} />
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="gray" size="sm">{asset.category}</Badge>
                  </div>
                </div>
                <div className="p-5 flex justify-between items-center">
                  <div className="space-y-1">
                    <h3 className="text-gray-900 font-bold text-sm">{asset.name}</h3>
                    <p className="text-gray-400 text-[11px] leading-relaxed line-clamp-1 max-w-[200px]">{asset.description}</p>
                  </div>
                  <Link
                    href={`/assets/${asset.id}`}
                    className="px-3.5 py-1.5 bg-brand-primary/8 hover:bg-brand-primary/15 text-brand-primary font-bold text-[11px] uppercase rounded-xl transition-all cursor-pointer"
                  >
                    Customize
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
        <section className="bg-gray-50 border-y border-gray-100 py-24">
          <div className="max-w-7xl mx-auto px-6 space-y-14">
            <div className="text-center space-y-3">
              <span className="section-label">Social Proof</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Loved by product designers</h2>
              <p className="text-gray-400 text-base max-w-lg mx-auto">
                Read how designers and engineers ship faster with brand-matched UI templates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="p-7 border border-gray-100 rounded-3xl bg-white hover:shadow-[0_4px_24px_rgba(0,0,0,0.07)] transition-all duration-300 space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex gap-0.5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm" />
                    <div>
                      <h4 className="text-gray-900 font-bold text-xs">{t.name}</h4>
                      <span className="text-gray-400 text-[11px]">{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING CTA ──────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="rounded-3xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 p-10 md:p-16 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-[80px] pointer-events-none" />

              <div className="space-y-6 max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold text-brand-secondary bg-brand-secondary/8 border border-brand-secondary/20 uppercase tracking-wider">
                  Limited Offer
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight tracking-tight">
                  Get full access to<br />PaletteKit Pro
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Unlock Figma variable syncs, infinite template downloads, priority asset updates, and compiled Tailwind snippets.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
                  {['Infinite Imports', 'Figma Sync Utility', 'Tailwind Hex Compilers', 'Priority Asset Requests'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-brand-accent flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 min-w-[280px] text-center space-y-6 shadow-sm">
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Professional Plan</span>
                  <div className="flex items-baseline justify-center text-gray-900 mt-2">
                    <span className="text-2xl font-black">$</span>
                    <span className="text-5xl font-black">15</span>
                    <span className="text-sm font-semibold text-gray-400 ml-1">/mo</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium block mt-1">Billed yearly · $180/yr</span>
                </div>
                <Link href="/pricing" className="block">
                  <Button variant="primary" size="md" className="w-full shadow-glow-primary">
                    Unlock Pro Access
                  </Button>
                </Link>
                <span className="text-[10px] text-gray-400 block">Cancel or pause anytime. 14-day refund policy.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="bg-gray-50 border-t border-gray-100 py-24">
          <div className="max-w-3xl mx-auto px-6 space-y-12">
            <div className="text-center space-y-3">
              <span className="section-label">Help Center</span>
              <h2 className="text-3xl font-black text-gray-900">Frequently Asked Questions</h2>
              <p className="text-gray-400 text-sm">Everything you need to know about variables, exports, and licenses.</p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-gray-100 rounded-2xl bg-white overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left text-sm font-bold text-gray-800 hover:bg-gray-50 flex justify-between items-center cursor-pointer transition-colors gap-4"
                    >
                      <span>{faq.question}</span>
                      <span className="text-brand-primary font-mono text-xl flex-shrink-0">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 bg-gray-50/50 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CLOSING CTA ──────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="rounded-3xl bg-gradient-to-br from-brand-primary via-brand-primary to-brand-secondary p-12 md:p-20 text-center space-y-8 relative overflow-hidden shadow-glow-primary">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.12),transparent_70%)] pointer-events-none" />
            <div className="relative space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold text-white/80 bg-white/15 border border-white/20 uppercase tracking-wider">
                Start for free
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                Build your brand system<br className="hidden md:block" /> in minutes, not weeks.
              </h2>
              <p className="text-white/70 text-base max-w-md mx-auto leading-relaxed">
                Join 52,000+ designers who ship production-ready branded UI using PaletteKit.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
              <Link href="/browse">
                <button className="px-8 py-3.5 rounded-2xl bg-white text-brand-primary font-bold text-sm hover:bg-gray-100 transition-colors shadow-lg cursor-pointer">
                  Browse Assets Free
                </button>
              </Link>
              <Link href="/pricing">
                <button className="px-8 py-3.5 rounded-2xl bg-white/15 border border-white/30 text-white font-bold text-sm hover:bg-white/25 transition-colors cursor-pointer">
                  See Pricing
                </button>
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* ── FLOATING BRAND CUSTOMIZER ─────────────────────────────────────── */}
      {panelOpen ? (
        <div className="fixed bottom-6 right-6 z-40 w-80 p-5 border border-gray-200 rounded-3xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.14)] animate-fade-in-up flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <span className="text-[11px] font-black text-gray-800 flex items-center gap-1.5 uppercase tracking-widest">
              <Palette className="w-3.5 h-3.5 text-brand-primary" /> Brand Personalizer
            </span>
            <button
              onClick={() => setPanelOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 bg-gray-50 border border-gray-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <BrandCustomizer showTitle={false} />
          <span className="text-[9px] text-gray-400 text-center leading-relaxed mt-1">
            Updating colors instantly recolors all buttons, borders, highlights, and cards across the page.
          </span>
        </div>
      ) : (
        <button
          onClick={() => setPanelOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-brand-primary text-white shadow-glow-primary hover:shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.45)] border border-brand-primary/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 text-xs font-bold animate-fade-in-up"
        >
          <Palette className="w-4 h-4" /> Personalize Colors
        </button>
      )}

      <Footer />
    </>
  );
}
