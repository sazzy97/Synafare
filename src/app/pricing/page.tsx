'use client';

import React, { useState } from 'react';
import { Sparkles, Check, HelpCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/ui/Button';

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const tiers = [
    {
      name: 'Starter',
      price: '0',
      description: 'Perfect for exploring presets and customizing individual buttons or card widgets.',
      features: [
        'Browse 10+ standard assets',
        'Real-time color personalization',
        'Copy CSS & Tailwind snippets',
        'Basic local browser bookmarks',
      ],
      cta: 'Start Free',
      variant: 'outline' as const,
      popular: false,
    },
    {
      name: 'Professional',
      price: billingPeriod === 'monthly' ? '19' : '15',
      description: 'Designed for active SaaS developers and UI/UX designers looking to export complex layouts.',
      features: [
        'Access to all current & future assets',
        'Unlimited code copies & downloads',
        'Direct Figma Sync & variables export',
        'Access to premium Collections',
        'Priority design system updates',
      ],
      cta: 'Upgrade to Pro',
      variant: 'primary' as const,
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Custom components, tailored layout templates, and multi-seat team management.',
      features: [
        'Everything in Professional tier',
        'Unlimited team seat licenses',
        'Bespoke template layout requests',
        'Dedicated Slack support channel',
        'Custom SSO and security controls',
      ],
      cta: 'Contact Sales',
      variant: 'outline' as const,
      popular: false,
    },
  ];

  return (
    <>
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 md:py-20 space-y-16 md:space-y-24">
        
        {/* Header Intro */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-brand-primary text-xs font-extrabold uppercase tracking-widest">Pricing Plans</span>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Tailored for your Workflow
          </h1>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Gain immediate access to premium layouts, figma exporting tools, and infinite downloads. Find a plan that fits.
          </p>

          {/* Billing Switch Toggle */}
          <div className="pt-4 flex justify-center items-center gap-4">
            <span className={`text-xs font-semibold ${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-500'}`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="w-12 h-6.5 rounded-full bg-white/5 border border-white/10 p-0.5 transition-all duration-300 relative cursor-pointer"
            >
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-brand-primary transition-all duration-300 ${
                billingPeriod === 'yearly' ? 'left-6.5' : 'left-0.5'
              }`}></span>
            </button>
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingPeriod === 'yearly' ? 'text-white' : 'text-gray-500'}`}>
              Billed Yearly
              <span className="px-2 py-0.5 rounded-md text-[9px] font-bold text-white bg-brand-secondary uppercase tracking-wider animate-pulse-glow">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col p-8 border rounded-3xl glass transition-all duration-500 relative ${
                tier.popular
                  ? 'border-brand-primary/40 bg-gray-900/30 hover:border-brand-primary/60 hover:shadow-glow-primary scale-100 md:scale-[1.03] z-10'
                  : 'border-white/5 bg-gray-900/10 hover:border-white/10 hover:-translate-y-1'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 text-[10px] font-black text-white rounded-full bg-brand-primary shadow-glow-primary uppercase tracking-widest flex items-center gap-1 border border-brand-primary/20">
                  <Sparkles className="w-3 h-3" /> Recommended
                </span>
              )}

              {/* Title & Price */}
              <div className="space-y-4 mb-6">
                <span className="text-xs font-extrabold uppercase tracking-widest text-gray-500">{tier.name}</span>
                <div className="flex items-baseline text-white">
                  {tier.price !== 'Custom' && <span className="text-3xl md:text-5xl font-black tracking-tight">$</span>}
                  <span className="text-4xl md:text-6xl font-black tracking-tight">{tier.price}</span>
                  {tier.price !== 'Custom' && (
                    <span className="ml-1 text-sm font-semibold text-gray-400">
                      /{billingPeriod === 'monthly' ? 'mo' : 'mo'}
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{tier.description}</p>
              </div>

              {/* Action Button */}
              <button
                className={`w-full py-3.5 font-bold rounded-2xl transition-all duration-300 mb-8 cursor-pointer text-xs uppercase tracking-wider ${
                  tier.popular
                    ? 'bg-brand-primary hover:bg-brand-primary-hover text-white shadow-glow-primary'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {tier.cta}
              </button>

              {/* Features List */}
              <ul className="space-y-4 text-xs text-gray-300 mb-6">
                {tier.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-brand-accent mt-0.5 flex-shrink-0">✓</span>
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <section className="space-y-12 max-w-4xl mx-auto pt-12 border-t border-white/5">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-white">Frequently Asked Questions</h2>
            <p className="text-gray-500 text-xs">Everything you need to know about billing, Figma sync, and licenses.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-2">
              <h4 className="text-white font-bold flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-primary flex-shrink-0" />
                How does Figma Syncing work?
              </h4>
              <p className="text-gray-400 text-xs leading-relaxed pl-6">
                Our Figma plugin pulls the brand values configured in your PaletteKit account and maps them directly to Local Variables in your Figma file, updating design blocks dynamically.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-bold flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-primary flex-shrink-0" />
                Can I export code for commercial projects?
              </h4>
              <p className="text-gray-400 text-xs leading-relaxed pl-6">
                Absolutely! All exported components are licensed under MIT, allowing you to use them in infinite personal and commercial web apps.
              </p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
