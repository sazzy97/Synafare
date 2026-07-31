'use client';

import React from 'react';
import { useBrandColors } from '@/context/BrandColorContext';
import { 
  Laptop, 
  Layers, 
  Sliders, 
  Compass, 
  HelpCircle, 
  Check, 
  Settings, 
  User, 
  TrendingUp, 
  MessageSquare,
  Sparkles,
  Zap,
  Phone,
  Bookmark
} from 'lucide-react';

interface AssetPreviewRendererProps {
  id: string;
}

export const AssetPreviewRenderer: React.FC<AssetPreviewRendererProps> = ({ id }) => {
  const { colors } = useBrandColors();
  
  // 1. Bespoke High-Fidelity Custom Previews
  switch (id) {
    case 'fintech-dashboard-2':
      return (
        <div className="bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl p-5 md:p-6 space-y-5 w-full max-w-2xl text-left">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <div>
              <h2 className="text-sm font-bold">Expense Analytics</h2>
              <p className="text-[10px] text-gray-400">Real-time spending insights</p>
            </div>
            <div className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300">
              Last 30 Days
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-24">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Total Balance</span>
              <h3 className="text-xl font-black mt-1">$142,384.50</h3>
              <span className="text-[8px] text-brand-primary font-semibold">↑ 12.4% from last month</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-24">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Monthly Spending</span>
              <h3 className="text-xl font-black mt-1">$12,492.10</h3>
              <span className="text-[8px] text-brand-secondary font-semibold">↓ 4.2% budget remaining</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="lg:col-span-2 p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Cash Flow Overview</span>
              <div className="h-28 flex items-end justify-between gap-1.5 pt-2">
                {[40, 60, 45, 80, 55, 95, 70].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary" style={{ height: `${h}%` }} />
                    <span className="text-[8px] text-gray-500 font-semibold">W{i+1}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Spending Categories</span>
              <div className="space-y-2.5 pt-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-brand-primary" /> Software SaaS
                  </span>
                  <span className="font-bold">$4,820</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-brand-secondary" /> Marketing
                  </span>
                  <span className="font-bold">$3,150</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-brand-accent" /> Travel
                  </span>
                  <span className="font-bold">$2,840</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Recent Transactions</span>
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-[10px] pb-1.5 border-b border-white/5">
                  <div>
                    <p className="font-bold">Stripe Payout</p>
                    <p className="text-[8px] text-gray-500">Today, 2:40 PM</p>
                  </div>
                  <span className="text-brand-accent font-bold">+$12,450</span>
                </div>
                <div className="flex justify-between items-center text-[10px] pb-1.5 border-b border-white/5">
                  <div>
                    <p className="font-bold">AWS Hosting</p>
                    <p className="text-[8px] text-gray-500">Yesterday, 9:15 AM</p>
                  </div>
                  <span className="text-gray-300 font-bold">-$1,492</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <div>
                    <p className="font-bold">Figma Plan</p>
                    <p className="text-[8px] text-gray-500">July 28, 4:30 PM</p>
                  </div>
                  <span className="text-gray-300 font-bold">-$450</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] uppercase font-bold text-gray-500 tracking-wider">
                  <span>Monthly Budget Limit</span>
                  <span className="text-brand-primary font-mono">78% Used</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full bg-brand-primary rounded-full transition-all" style={{ width: '78%' }} />
                </div>
              </div>

              <div className="space-y-1.5 pt-2.5 border-t border-white/5">
                <div className="flex justify-between text-[9px] uppercase font-bold text-gray-500 tracking-wider">
                  <span>Q3 Savings Goal</span>
                  <span className="text-brand-secondary font-mono">$45k / $50k</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full bg-brand-secondary rounded-full transition-all" style={{ width: '90%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'fintech-hero-1':
      return (
        <div className="relative overflow-hidden bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl p-6 md:p-12 w-full max-w-3xl">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-secondary/5 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-gray-300 hover:border-brand-primary/30 transition-colors cursor-pointer">
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-accent"></span>
              </span>
              <span>Introducing PaletteKit 2.0</span>
              <span className="text-gray-600 font-bold">|</span>
              <span className="text-brand-primary hover:underline">Release Notes →</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto">
              The new standard for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">digital banking</span> infrastructure.
            </h1>

            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
              Empower your product team with pre-built UI components, global tokens, and Stripe-quality styling designed to scale from Series A to IPO.
            </p>

            <div className="flex justify-center items-center gap-3">
              <button className="px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
                Get Started Free
              </button>
              <button className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                Talk to Sales
              </button>
            </div>

            <div className="pt-6 border-t border-white/5 space-y-3">
              <span className="text-[8px] uppercase tracking-widest font-extrabold text-gray-500 block">Trusted by industry-leading startups</span>
              <div className="flex justify-center items-center gap-6 opacity-40 grayscale hover:opacity-60 transition-opacity text-[10px] font-black tracking-tighter">
                <span>STRIPE</span>
                <span>VERCEL</span>
                <span>LINEAR</span>
                <span>FRAMER</span>
                <span>FIGMA</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'fintech-bill-splitting-3':
      return (
        <div className="bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl p-5 md:p-6 space-y-5 w-full max-w-2xl text-left">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-white/5 gap-3">
            <div>
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                Apartment 4B Expenses
              </h2>
              <p className="text-[10px] text-gray-400">Active bill splitting & group balances</p>
            </div>
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300">
                3 Active Groups
              </span>
              <button className="px-2.5 py-1 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-[9px] font-bold shadow-glow-primary transition-all cursor-pointer">
                + New Expense
              </button>
            </div>
          </div>

          {/* Balance Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-20">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Total Balance</span>
              <h3 className="text-lg font-black mt-1 text-brand-accent">+$180.45</h3>
              <span className="text-[8px] text-gray-400 font-medium">You are owed overall</span>
            </div>
            <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-20">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">You Owe</span>
              <h3 className="text-lg font-black mt-1 text-amber-500">$65.00</h3>
              <span className="text-[8px] text-gray-400 font-medium">To Marcus (Rent split)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-20">
              <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">You Are Owed</span>
              <h3 className="text-lg font-black mt-1 text-brand-primary">$245.45</h3>
              <span className="text-[8px] text-gray-400 font-medium">From Sarah & Alex</span>
            </div>
          </div>

          {/* Main Content Split */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Left Col: Groups & Categories */}
            <div className="space-y-3 md:col-span-1">
              {/* Groups List */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Active Groups</span>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] p-1.5 rounded bg-brand-primary/10 border border-brand-primary/20">
                    <span className="font-semibold text-brand-primary">Apartment 4B</span>
                    <span className="text-[9px] text-brand-primary font-bold">Active</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] p-1.5 rounded hover:bg-white/5 cursor-pointer">
                    <span className="text-gray-300">Iceland Trip</span>
                    <span className="text-[9px] text-gray-500">Settled</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] p-1.5 rounded hover:bg-white/5 cursor-pointer">
                    <span className="text-gray-300">Dinner Club</span>
                    <span className="text-[9px] text-amber-500 font-semibold">-$15.00</span>
                  </div>
                </div>
              </div>

              {/* Expense Categories */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Categories</span>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-gray-400">
                      <span>Rent & Utilities</span>
                      <span className="font-semibold text-white">$450.00</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-primary rounded-full" style={{ width: '65%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-gray-400">
                      <span>Groceries & Food</span>
                      <span className="font-semibold text-white">$180.20</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-secondary rounded-full" style={{ width: '40%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-gray-400">
                      <span>Household Goods</span>
                      <span className="font-semibold text-white">$65.00</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-accent rounded-full" style={{ width: '20%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right/Middle Col: Settlement Tracker & Activity Feed */}
            <div className="md:col-span-2 space-y-3">
              {/* Settlement Tracker & Friends */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Settlement Tracker</span>
                  <span className="text-[8px] text-brand-primary font-bold hover:underline cursor-pointer">Settle All</span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-[10px] text-brand-primary border border-brand-primary/30">
                        S
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold">Sarah Jenkins</h4>
                        <p className="text-[8px] text-gray-400">Owes you for Grocery split</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-brand-primary font-black">+$145.45</span>
                      <button className="px-2 py-0.5 rounded text-[8px] font-bold bg-brand-primary hover:bg-brand-primary-hover text-white cursor-pointer transition-colors">
                        Remind
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand-secondary/20 flex items-center justify-center font-bold text-[10px] text-brand-secondary border border-brand-secondary/30">
                        M
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold">Marcus Thorne</h4>
                        <p className="text-[8px] text-gray-400">You owe for Electricity split</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-amber-500 font-black">-$65.00</span>
                      <button className="px-2 py-0.5 rounded text-[8px] font-bold bg-white/10 hover:bg-white/20 border border-white/10 text-white cursor-pointer transition-colors">
                        Pay
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center font-bold text-[10px] text-brand-accent border border-brand-accent/30">
                        A
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold">Alex Rivera</h4>
                        <p className="text-[8px] text-gray-400">Owes you for Wifi split</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-brand-primary font-black">+$100.00</span>
                      <button className="px-2 py-0.5 rounded text-[8px] font-bold bg-brand-primary hover:bg-brand-primary-hover text-white cursor-pointer transition-colors">
                        Remind
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activity Feed & Spending Graph */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Recent Activity */}
                <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5">
                  <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Activity Feed</span>
                  <div className="space-y-2">
                    <div className="text-[9px] pb-1.5 border-b border-white/5 space-y-0.5">
                      <p className="text-gray-300 font-medium">
                        <span className="font-bold text-white">Sarah</span> added <span className="font-bold text-brand-primary">Trader Joe's</span>
                      </p>
                      <p className="text-[8px] text-gray-500">Today, 11:30 AM • Split equally</p>
                    </div>
                    <div className="text-[9px] pb-1.5 border-b border-white/5 space-y-0.5">
                      <p className="text-gray-300 font-medium">
                        <span className="font-bold text-white">You</span> settled with <span className="font-bold text-brand-secondary">Alex</span>
                      </p>
                      <p className="text-[8px] text-gray-500">Yesterday, 4:15 PM • Received $45.00</p>
                    </div>
                    <div className="text-[9px] space-y-0.5">
                      <p className="text-gray-300 font-medium">
                        <span className="font-bold text-white">Marcus</span> added <span className="font-bold text-brand-accent">Electricity Bill</span>
                      </p>
                      <p className="text-[8px] text-gray-500">July 28 • You owe $65.00</p>
                    </div>
                  </div>
                </div>

                {/* Monthly Spending Overview */}
                <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5">
                  <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Monthly Spending</span>
                  <div className="h-16 flex items-end justify-between gap-1 pt-2">
                    {[25, 45, 30, 85, 60, 50].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary animate-fade-in" style={{ height: `${val}%` }} />
                        <span className="text-[7px] text-gray-500">M{idx+1}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center pt-1 border-t border-white/5">
                    <span className="text-[8px] text-brand-secondary font-bold">Average: $215.40/mo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-saas-landing-4':
      return (
        <div className="bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl text-left font-sans">
          {/* Mock Navigation Bar */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-gray-900/10 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-lg bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent flex items-center justify-center font-bold text-[11px] text-white">
                N
              </div>
              <span className="text-xs font-bold tracking-tight">nexus.ai</span>
            </div>
            <div className="hidden sm:flex gap-5 text-[10px] font-medium text-gray-400">
              <span className="hover:text-white transition-colors cursor-pointer">Features</span>
              <span className="hover:text-white transition-colors cursor-pointer">Workflow</span>
              <span className="hover:text-white transition-colors cursor-pointer">Pricing</span>
              <span className="hover:text-white transition-colors cursor-pointer">FAQ</span>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-white text-black text-[10px] font-bold hover:bg-gray-200 transition-colors cursor-pointer">
              Launch App
            </button>
          </div>

          <div className="max-h-[600px] overflow-y-auto space-y-16 pb-16 scrollbar-none">
            {/* 1. Hero Section */}
            <section className="relative pt-16 px-6 text-center space-y-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300 hover:border-brand-primary/30 transition-colors cursor-pointer">
                <span className="px-1.5 py-0.5 rounded-full bg-brand-primary/20 text-brand-primary font-bold text-[8px] uppercase">New</span>
                <span>Nexus agent workflows are now live</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto">
                Deploy autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">AI agents</span> to automate production operations.
              </h1>

              <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
                Connect your codebase, databases, and APIs. Nexus continuously monitors system telemetry, automates code updates, and alerts your team in plain English.
              </p>

              <div className="flex justify-center items-center gap-3">
                <button className="px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
                  Start Free Trial
                </button>
                <button className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                  Talk to Sales
                </button>
              </div>

              {/* Minimal Canvas Preview Card */}
              <div className="max-w-xl mx-auto mt-10 p-2 rounded-2xl bg-gray-900/40 border border-white/5 shadow-2xl relative">
                <div className="w-full h-44 rounded-xl bg-gray-950 border border-white/5 overflow-hidden flex flex-col">
                  {/* Fake UI Header */}
                  <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 bg-gray-900/20 text-[9px] text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
                    </div>
                    <span>agent_nexus_prod.log</span>
                    <span className="w-1.5 h-1.5" />
                  </div>
                  {/* Fake Logs Console */}
                  <div className="p-3 text-[8px] font-mono text-gray-400 space-y-1.5 text-left overflow-y-hidden">
                    <p className="text-brand-primary font-bold">INFO: agent initialization complete. Target: repository_production</p>
                    <p className="text-brand-secondary">DEBUG: scanning schema migrations ... found 1 unsynced file</p>
                    <p className="text-amber-500">WARNING: potential table lock detected on table "orders"</p>
                    <p className="text-brand-accent">AGENT ACTION: applying non-blocking index patch to orders(created_at)</p>
                    <p className="text-green-400 font-bold">SUCCESS: telemetry latency reduced by 40% • pull request #452 merged</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Features Grid */}
            <section className="px-6 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-[9px] uppercase font-bold text-brand-primary tracking-widest">Capabilities</span>
                <h2 className="text-xl md:text-2xl font-bold">Designed for deep engineering integration</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 hover:border-brand-primary/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary text-xs">
                    ⌥
                  </div>
                  <h3 className="text-xs font-bold">Predictive Tuning</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Automatically scans logs to optimize configuration parameters before issues impact clients.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 hover:border-brand-secondary/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary text-xs">
                    ✦
                  </div>
                  <h3 className="text-xs font-bold">Autonomous Repair</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Writes clean code patches, runs local regression checks, and opens PRs on GitHub instantly.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 hover:border-brand-accent/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent text-xs">
                    ❈
                  </div>
                  <h3 className="text-xs font-bold">Semantic Alerts</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Translates complex microservice tracing traces into plain English messages delivered via Slack.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. AI Workflow Visualization */}
            <section className="px-6 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-[9px] uppercase font-bold text-brand-secondary tracking-widest">Workflow Engine</span>
                <h2 className="text-xl md:text-2xl font-bold">How Nexus agent loops execute</h2>
              </div>

              <div className="p-5 rounded-2xl bg-gray-900/40 border border-white/5 relative">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative z-10">
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center font-bold text-[9px] text-white">
                      1
                    </div>
                    <span className="text-[10px] font-bold text-white">Telemetry Sync</span>
                    <span className="text-[8px] text-gray-400 max-w-[120px]">Scrapes metrics from Datadog or Prometheus</span>
                  </div>

                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-6 h-6 rounded-full bg-brand-secondary flex items-center justify-center font-bold text-[9px] text-white">
                      2
                    </div>
                    <span className="text-[10px] font-bold text-white">Cognitive Analysis</span>
                    <span className="text-[8px] text-gray-400 max-w-[120px]">Nexus LLM maps traces to repository files</span>
                  </div>

                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-6 h-6 rounded-full bg-brand-accent flex items-center justify-center font-bold text-[9px] text-white">
                      3
                    </div>
                    <span className="text-[10px] font-bold text-white">Patch Execution</span>
                    <span className="text-[8px] text-gray-400 max-w-[120px]">Local Docker sandbox applies and verifies fixes</span>
                  </div>

                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-[9px] text-white">
                      4
                    </div>
                    <span className="text-[10px] font-bold text-white">Production Release</span>
                    <span className="text-[8px] text-gray-400 max-w-[120px]">Deploys via GitHub action with monitoring</span>
                  </div>
                </div>
                {/* Visual Connection line behind workflow */}
                <div className="hidden sm:block absolute top-[30px] left-12 right-12 h-[1px] bg-gradient-to-r from-brand-primary via-brand-secondary to-emerald-500 z-0 opacity-30" />
              </div>
            </section>

            {/* 4. Testimonials */}
            <section className="px-6 py-6 border-y border-white/5 bg-white/[0.01]">
              <div className="max-w-xl mx-auto text-center space-y-4">
                <p className="text-xs md:text-sm font-medium italic text-gray-300">
                  "Nexus has changed how we manage microservice reliability. Our engineering team no longer takes weekend pages. The agent identifies and resolves anomalies autonomously in minutes."
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center text-[10px] font-bold text-brand-primary">
                    JD
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold">Jason Drake</h4>
                    <p className="text-[8px] text-gray-500">VP Engineering, LinearStack</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Pricing Cards */}
            <section className="px-6 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-[9px] uppercase font-bold text-brand-accent tracking-widest">Pricing Plan</span>
                <h2 className="text-xl md:text-2xl font-bold">Transparent, scale-aligned pricing</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                <div className="p-5 rounded-xl bg-gray-900/40 border border-white/5 space-y-4">
                  <div>
                    <h3 className="text-xs font-bold text-gray-400">Team Starter</h3>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-black text-white">$49</span>
                      <span className="text-[9px] text-gray-500">/ agent / month</span>
                    </div>
                  </div>
                  <ul className="text-[9px] text-gray-400 space-y-2">
                    <li className="flex items-center gap-1.5">✓ Up to 5 connected repositories</li>
                    <li className="flex items-center gap-1.5">✓ Standard agent telemetry scanning</li>
                    <li className="flex items-center gap-1.5">✓ Slack & GitHub integrations</li>
                  </ul>
                  <button className="w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-[10px] font-bold transition-colors cursor-pointer">
                    Get Started
                  </button>
                </div>

                <div className="p-5 rounded-xl bg-gray-900/40 border border-brand-primary/30 shadow-glow-primary relative overflow-hidden space-y-4">
                  <div className="absolute top-0 right-0 px-2 py-0.5 rounded-bl bg-brand-primary text-white text-[7px] uppercase font-bold tracking-wider">
                    Recommended
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-brand-primary">Production Scale</h3>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-black text-white">$149</span>
                      <span className="text-[9px] text-gray-400">/ agent / month</span>
                    </div>
                  </div>
                  <ul className="text-[9px] text-gray-400 space-y-2">
                    <li className="flex items-center gap-1.5 text-white">✓ Unlimited connected repositories</li>
                    <li className="flex items-center gap-1.5 text-white">✓ High-priority autonomous PR agent</li>
                    <li className="flex items-center gap-1.5 text-white">✓ Telemetry anomaly detection under 5s</li>
                    <li className="flex items-center gap-1.5 text-white">✓ Dedicated staging sandbox checks</li>
                  </ul>
                  <button className="w-full py-2 rounded-lg bg-brand-primary text-white text-[10px] font-bold hover:bg-brand-primary-hover shadow-glow-primary transition-colors cursor-pointer">
                    Upgrade to Scale
                  </button>
                </div>
              </div>
            </section>

            {/* 6. FAQ Accordion */}
            <section className="px-6 space-y-6 max-w-xl mx-auto">
              <div className="text-center space-y-2">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Common Inquiries</span>
                <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-2 text-left">
                <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                  <h4 className="text-[10px] font-bold text-white flex justify-between items-center">
                    Is Nexus secure with proprietary codebase logic?
                    <span className="text-brand-primary">+</span>
                  </h4>
                  <p className="text-[9px] text-gray-400 leading-relaxed">
                    Yes. Nexus hosts local sandboxed models and operates completely client-side or within a private VPN tunnel if required.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <h4 className="text-[10px] font-bold text-white flex justify-between items-center cursor-pointer hover:text-brand-primary transition-colors">
                    Can agents execute PRs without approvals?
                    <span className="text-gray-500">+</span>
                  </h4>
                </div>
                <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <h4 className="text-[10px] font-bold text-white flex justify-between items-center cursor-pointer hover:text-brand-primary transition-colors">
                    What monitoring services are supported?
                    <span className="text-gray-500">+</span>
                  </h4>
                </div>
              </div>
            </section>

            {/* 7. CTA Conversion Banner */}
            <section className="px-6 max-w-xl mx-auto">
              <div className="p-8 rounded-2xl bg-gradient-to-tr from-brand-primary/10 via-brand-secondary/5 to-white/5 border border-white/5 text-center space-y-5 relative">
                <div className="absolute top-0 left-1/4 w-32 h-32 bg-brand-primary/15 rounded-full blur-[50px] pointer-events-none" />
                <h2 className="text-lg md:text-2xl font-bold">Ready to deploy your first Nexus agent?</h2>
                <p className="text-[10px] text-gray-400 max-w-xs mx-auto">
                  Get started in under 3 minutes. Zero setup fees. Cancel or modify active agents at any time.
                </p>
                <button className="px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
                  Launch Nexus Now
                </button>
              </div>
            </section>
          </div>
        </div>
      );

    case 'ai-chat-interface-5':
      return (
        <div className="bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl flex flex-col md:flex-row h-[550px] text-left font-sans">
          {/* Left Panel: Sources / Workspace Panel */}
          <div className="w-full md:w-56 border-r border-white/5 bg-gray-900/20 flex flex-col justify-between p-4 gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Sources & Context</span>
                <span className="text-[8px] text-brand-primary font-bold hover:underline cursor-pointer">Add context</span>
              </div>
              <div className="space-y-2">
                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-1 hover:border-brand-primary/20 cursor-pointer transition-colors">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-gray-300 flex items-center gap-1.5">
                      <span className="text-brand-primary">📄</span> vector_utils.py
                    </span>
                    <span className="text-gray-500 font-semibold">94% match</span>
                  </div>
                  <p className="text-[8px] text-gray-500 line-clamp-2">Contains standard Euclidean and cosine distance formulas used in indexing.</p>
                </div>

                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-1 hover:border-brand-secondary/20 cursor-pointer transition-colors">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-gray-300 flex items-center gap-1.5">
                      <span className="text-brand-secondary">📄</span> similarity_docs.md
                    </span>
                    <span className="text-gray-500 font-semibold">82% match</span>
                  </div>
                  <p className="text-[8px] text-gray-500 line-clamp-2">Documentation on high-dimensional search indices and pruning algorithms.</p>
                </div>

                <div className="p-2 rounded bg-white/5 border border-white/5 space-y-1 hover:border-brand-accent/20 cursor-pointer transition-colors">
                  <div className="flex justify-between items-center text-[9px]">
                    <span className="font-bold text-gray-300 flex items-center gap-1.5">
                      <span className="text-brand-accent">📄</span> dataset.csv
                    </span>
                    <span className="text-gray-500 font-semibold">Attached</span>
                  </div>
                  <p className="text-[8px] text-gray-500 line-clamp-2">500 sample test embeddings representing user query vectors.</p>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-brand-primary/5 border border-brand-primary/10 text-center">
              <span className="text-[8px] text-brand-primary font-bold block mb-1">Nexus Knowledge Index</span>
              <span className="text-[7px] text-gray-400 block">3 files indexed • 4,821 tokens</span>
            </div>
          </div>

          {/* Right Panel: Chat Interface */}
          <div className="flex-1 flex flex-col justify-between h-full bg-gray-950">
            {/* Top Bar: Model Selector */}
            <div className="flex justify-between items-center px-4 py-3 border-b border-white/5 bg-gray-900/10 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400">Model:</span>
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer text-[9px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
                  <span>nexus-ultra-1.5</span>
                  <span className="text-gray-500 text-[8px]">▼</span>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="text-[8px] text-gray-500 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" /> API: Online
                </span>
              </div>
            </div>

            {/* Conversation Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
              {/* User Message */}
              <div className="flex gap-3 justify-end">
                <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-2xl rounded-tr-sm p-3 max-w-[85%] text-[10px] leading-relaxed text-gray-200">
                  <p>Write a cosine similarity function in Python using NumPy. Add standard docstrings explaining the math.</p>
                </div>
              </div>

              {/* Assistant Message */}
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent flex items-center justify-center font-black text-[9px] text-white shrink-0 mt-0.5 shadow-glow-primary">
                  N
                </div>
                <div className="space-y-2.5 max-w-[85%]">
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl rounded-tl-sm p-3.5 text-[10px] leading-relaxed space-y-2.5">
                    <p className="text-gray-300">Here is the implementation of cosine similarity using NumPy. This computes the dot product of vectors normalized by their Euclidean norms:</p>
                    
                    {/* Code block with syntax styling look */}
                    <div className="rounded-xl border border-white/10 overflow-hidden font-mono text-[9px] bg-gray-900/60 shadow-lg">
                      <div className="flex justify-between items-center bg-gray-900 px-3 py-1.5 border-b border-white/5 text-gray-400">
                        <span>cosine_similarity.py</span>
                        <button className="hover:text-white transition-colors cursor-pointer text-[8px] font-bold">Copy</button>
                      </div>
                      <div className="p-3 space-y-1 overflow-x-auto text-left text-gray-350">
                        <p><span className="text-brand-secondary">import</span> numpy <span className="text-brand-secondary">as</span> np</p>
                        <p className="text-gray-500"># Cosine similarity formula: (A · B) / (||A|| * ||B||)</p>
                        <p><span className="text-brand-primary">def</span> <span className="text-brand-accent">cosine_similarity</span>(a, b):</p>
                        <p className="pl-4 text-emerald-500">"""Computes similarity index."""</p>
                        <p className="pl-4">dot_product = np.dot(a, b)</p>
                        <p className="pl-4">norm_a = np.linalg.norm(a)</p>
                        <p className="pl-4">norm_b = np.linalg.norm(b)</p>
                        <p className="pl-4"><span className="text-brand-secondary">return</span> dot_product / (norm_a * norm_b)</p>
                      </div>
                    </div>
                  </div>

                  {/* Message Actions */}
                  <div className="flex items-center gap-3 pl-1 text-[8px] text-gray-500">
                    <button className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">👍 Helpful</button>
                    <span className="text-gray-800">|</span>
                    <button className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">👎 Unhelpful</button>
                    <span className="text-gray-800">|</span>
                    <button className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">⟲ Retry</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Input & Prompt Suggestions Area */}
            <div className="p-4 border-t border-white/5 space-y-3 bg-gray-900/10">
              {/* Prompt Suggestions */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[8px]">
                <button className="px-2.5 py-1 rounded-full bg-white/5 border border-white/5 hover:border-brand-primary/30 transition-all cursor-pointer whitespace-nowrap text-gray-400 hover:text-white">
                  Explain mathematical derivation
                </button>
                <button className="px-2.5 py-1 rounded-full bg-white/5 border border-white/5 hover:border-brand-secondary/30 transition-all cursor-pointer whitespace-nowrap text-gray-400 hover:text-white">
                  Optimize for sparse matrices
                </button>
                <button className="px-2.5 py-1 rounded-full bg-white/5 border border-white/5 hover:border-brand-accent/30 transition-all cursor-pointer whitespace-nowrap text-gray-400 hover:text-white">
                  Translate to TypeScript
                </button>
              </div>

              {/* Input Box Wrapper */}
              <div className="relative rounded-2xl bg-white/5 border border-white/10 focus-within:border-brand-primary/40 transition-colors p-2.5 flex flex-col gap-2">
                {/* File Attachment List */}
                <div className="flex gap-1">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-brand-primary/10 border border-brand-primary/20 text-[8px] font-bold text-brand-primary">
                    <span>dataset.csv</span>
                    <span className="text-gray-500 hover:text-white cursor-pointer">×</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  {/* File Upload Paperclip Button */}
                  <button className="p-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer text-gray-400 hover:text-white text-xs">
                    📎
                  </button>
                  <input 
                    type="text" 
                    placeholder="Ask Nexus agent or discuss context..." 
                    className="flex-1 bg-transparent border-none outline-none text-[10px] text-white placeholder-gray-500"
                  />
                  <button className="px-3 py-1.5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-[9px] font-bold shadow-glow-primary transition-all cursor-pointer">
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'real-estate-landing-6':
      return (
        <div className="bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl text-left font-sans">
          {/* Mock Navigation Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-gray-900/10 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-lg bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent flex items-center justify-center font-bold text-[11px] text-white">
                A
              </div>
              <span className="text-xs font-bold tracking-tight">aethera.co</span>
            </div>
            <div className="hidden sm:flex gap-5 text-[10px] font-medium text-gray-400">
              <span className="hover:text-white transition-colors cursor-pointer">Explore</span>
              <span className="hover:text-white transition-colors cursor-pointer">Featured</span>
              <span className="hover:text-white transition-colors cursor-pointer">Benefits</span>
              <span className="hover:text-white transition-colors cursor-pointer">Testimonials</span>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-[10px] font-bold shadow-glow-primary transition-colors cursor-pointer">
              List Property
            </button>
          </div>

          <div className="max-h-[600px] overflow-y-auto space-y-12 pb-16 scrollbar-none">
            {/* 1. Hero Section & Search Bar */}
            <section className="relative pt-12 px-6 text-center space-y-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300">
                <span className="px-1.5 py-0.5 rounded-full bg-brand-primary/20 text-brand-primary font-bold text-[8px] uppercase">New Preset</span>
                <span>Premium properties now available</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto">
                Find your dream home in your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">favorite neighborhood</span>.
              </h1>
              
              <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
                Discover hand-verified premium properties from private mountain lodges to beachfront penthouses. Managed securely, closed transparently.
              </p>

              {/* Property Search Overlay */}
              <div className="max-w-xl mx-auto mt-8 p-3 rounded-2xl bg-gray-900/40 border border-white/5 shadow-2xl relative space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="flex flex-col text-left p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[7px] uppercase font-bold text-gray-500 tracking-wider">Location</span>
                    <input 
                      type="text" 
                      placeholder="Aspen, Colorado" 
                      className="bg-transparent border-none outline-none text-[10px] text-white placeholder-gray-400 mt-0.5"
                      readOnly
                    />
                  </div>
                  <div className="flex flex-col text-left p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[7px] uppercase font-bold text-gray-500 tracking-wider">Price Range</span>
                    <div className="flex justify-between items-center mt-0.5">
                      <span className="text-[10px] text-white font-medium">$500k - $1.2M</span>
                      <span className="text-gray-500 text-[8px]">▼</span>
                    </div>
                  </div>
                  <div className="flex flex-col text-left p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[7px] uppercase font-bold text-gray-500 tracking-wider">Property Type</span>
                    <div className="flex justify-between items-center mt-0.5">
                      <span className="text-[10px] text-white font-medium">Luxury Cabin</span>
                      <span className="text-gray-500 text-[8px]">▼</span>
                    </div>
                  </div>
                </div>
                <button className="w-full py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
                  Search Properties
                </button>
              </div>
            </section>

            {/* 2. Property Categories */}
            <section className="px-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Property Categories</span>
                <span className="text-[8px] text-brand-primary font-bold hover:underline cursor-pointer">View All</span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none text-[9px]">
                <button className="px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold whitespace-nowrap">
                  🏕️ Luxury Cabins
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-brand-secondary/30 text-gray-400 hover:text-white transition-all whitespace-nowrap cursor-pointer">
                  🏡 Private Villas
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-brand-accent/30 text-gray-400 hover:text-white transition-all whitespace-nowrap cursor-pointer">
                  🏢 Glass Penthouses
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-brand-secondary/30 text-gray-400 hover:text-white transition-all whitespace-nowrap cursor-pointer">
                  🏖️ Beachfront Lofts
                </button>
              </div>
            </section>

            {/* 3. Featured Listings */}
            <section className="px-6 space-y-6">
              <div className="text-center sm:text-left space-y-1">
                <span className="text-[9px] uppercase font-bold text-brand-primary tracking-widest block">Featured Listings</span>
                <h2 className="text-xl font-bold">Hand-picked premium estates</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Card 1 */}
                <div className="rounded-2xl border border-white/5 bg-gray-900/40 overflow-hidden flex flex-col justify-between hover:border-brand-primary/20 transition-all cursor-pointer group">
                  <div className="relative h-28 w-full bg-gray-800">
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-primary/95 text-[7px] uppercase font-bold tracking-wider text-white">
                      Trending
                    </div>
                    <div className="w-full h-full bg-gradient-to-tr from-brand-primary/20 via-brand-secondary/10 to-transparent flex items-center justify-center text-xs font-semibold text-gray-500">
                      🏔️ Cabin Image
                    </div>
                  </div>
                  <div className="p-3 space-y-2 text-left">
                    <div className="flex justify-between items-start">
                      <h4 className="text-[10px] font-bold truncate max-w-[70%]">Mountain Peak Lodge</h4>
                      <span className="text-[9px] text-brand-accent font-black">$750,000</span>
                    </div>
                    <p className="text-[8px] text-gray-400">Aspen, Colorado</p>
                    <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-gray-400">
                      <span>3 Beds • 2 Baths</span>
                      <span className="text-brand-primary font-bold">★ 4.9</span>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="rounded-2xl border border-white/5 bg-gray-900/40 overflow-hidden flex flex-col justify-between hover:border-brand-secondary/20 transition-all cursor-pointer group">
                  <div className="relative h-28 w-full bg-gray-800">
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-secondary/95 text-[7px] uppercase font-bold tracking-wider text-white">
                      Featured
                    </div>
                    <div className="w-full h-full bg-gradient-to-tr from-brand-secondary/20 via-brand-accent/10 to-transparent flex items-center justify-center text-xs font-semibold text-gray-500">
                      🌊 Sunset Villa
                    </div>
                  </div>
                  <div className="p-3 space-y-2 text-left">
                    <div className="flex justify-between items-start">
                      <h4 className="text-[10px] font-bold truncate max-w-[70%]">Sunset Ocean Villa</h4>
                      <span className="text-[9px] text-brand-accent font-black">$1,850,000</span>
                    </div>
                    <p className="text-[8px] text-gray-400">Malibu, California</p>
                    <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-gray-400">
                      <span>4 Beds • 4.5 Baths</span>
                      <span className="text-brand-primary font-bold">★ 4.8</span>
                    </div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="rounded-2xl border border-white/5 bg-gray-900/40 overflow-hidden flex flex-col justify-between hover:border-brand-accent/20 transition-all cursor-pointer group">
                  <div className="relative h-28 w-full bg-gray-800">
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-accent/95 text-[7px] uppercase font-bold tracking-wider text-white">
                      Exclusive
                    </div>
                    <div className="w-full h-full bg-gradient-to-tr from-brand-accent/20 via-brand-primary/10 to-transparent flex items-center justify-center text-xs font-semibold text-gray-500">
                      🏙️ Glass Penthouse
                    </div>
                  </div>
                  <div className="p-3 space-y-2 text-left">
                    <div className="flex justify-between items-start">
                      <h4 className="text-[10px] font-bold truncate max-w-[70%]">Glass Skyline Loft</h4>
                      <span className="text-[9px] text-brand-accent font-black">$2,200,000</span>
                    </div>
                    <p className="text-[8px] text-gray-400">New York, New York</p>
                    <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-gray-400">
                      <span>2 Beds • 2.5 Baths</span>
                      <span className="text-brand-primary font-bold">★ 4.95</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Benefits / Trust */}
            <section className="px-6 space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[9px] uppercase font-bold text-brand-secondary tracking-widest block">Safe & Trustworthy</span>
                <h2 className="text-lg font-bold">Why buyers prefer Aethera Marketplace</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-2 text-center">
                  <span className="text-brand-primary text-base">🛡️</span>
                  <h3 className="text-[10px] font-bold">Verified Listings</h3>
                  <p className="text-[8px] text-gray-400">Every single property undergoes strict inspection and title clearance checks before listing.</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-2 text-center">
                  <span className="text-brand-secondary text-base">🔒</span>
                  <h3 className="text-[10px] font-bold">Secure Transactions</h3>
                  <p className="text-[8px] text-gray-400">Safe online escrow systems and digital deposits make buying contracts completely secure.</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-2 text-center">
                  <span className="text-brand-accent text-base">👔</span>
                  <h3 className="text-[10px] font-bold">Local Advisors</h3>
                  <p className="text-[8px] text-gray-400">Get connected with dedicated real estate attorneys and advisors at no additional cost.</p>
                </div>
              </div>
            </section>

            {/* 5. Testimonial Banner */}
            <section className="px-6 py-6 border-y border-white/5 bg-white/[0.01]">
              <div className="max-w-xl mx-auto text-center space-y-4">
                <p className="text-xs md:text-sm font-medium italic text-gray-300">
                  "Finding our cabin in Aspen through Aethera was completely stress-free. The verification logs and escrow service gave us total peace of mind."
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center text-[10px] font-bold text-brand-primary">
                    OV
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold">Olivia Vance</h4>
                    <p className="text-[8px] text-gray-500">Cabin Buyer, Aspen Presets</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Contact / Inquiry Form */}
            <section className="px-6 max-w-xl mx-auto space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Have Questions?</span>
                <h2 className="text-lg font-bold">Request property documentation</h2>
              </div>

              <div className="p-5 rounded-2xl bg-gray-900/40 border border-white/5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col text-left gap-1">
                    <label className="text-[8px] uppercase font-bold text-gray-500 tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Sarah Jenkins" 
                      className="p-2.5 rounded-lg bg-white/5 border border-white/10 focus:border-brand-primary/40 outline-none text-[10px] text-white placeholder-gray-500"
                    />
                  </div>
                  <div className="flex flex-col text-left gap-1">
                    <label className="text-[8px] uppercase font-bold text-gray-500 tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="sarah@example.com" 
                      className="p-2.5 rounded-lg bg-white/5 border border-white/10 focus:border-brand-primary/40 outline-none text-[10px] text-white placeholder-gray-500"
                    />
                  </div>
                </div>
                <div className="flex flex-col text-left gap-1">
                  <label className="text-[8px] uppercase font-bold text-gray-500 tracking-wider">Inquiry Message</label>
                  <textarea 
                    placeholder="I am interested in Mountain Peak Lodge. Please send the inspection log..." 
                    rows={3}
                    className="p-2.5 rounded-lg bg-white/5 border border-white/10 focus:border-brand-primary/40 outline-none text-[10px] text-white placeholder-gray-500 resize-none"
                  />
                </div>
                <button className="w-full py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
                  Submit Inquiry
                </button>
              </div>
            </section>
          </div>
        </div>
      );

    case 'real-estate-landlord-7':
      return (
        <div className="bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl text-left font-sans">
          {/* Mock Navigation Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 py-4 border-b border-white/5 bg-gray-900/10 backdrop-blur-md gap-3">
            <div>
              <h2 className="text-sm font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                Aethera Landlord Console
              </h2>
              <p className="text-[10px] text-gray-400">Professional multi-property analytics</p>
            </div>
            <div className="flex gap-2">
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-bold text-gray-300">
                <span>Show: All Properties (12)</span>
                <span className="text-gray-500 text-[8px]">▼</span>
              </div>
              <button className="px-3 py-1 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-[9px] font-bold shadow-glow-primary transition-all cursor-pointer">
                + Add Property
              </button>
            </div>
          </div>

          <div className="max-h-[600px] overflow-y-auto space-y-5 p-5 md:p-6 scrollbar-none">
            {/* 1. Metric Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Occupancy Rate */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Occupancy Rate</span>
                <div className="mt-1">
                  <h3 className="text-lg font-black">94.2%</h3>
                  <span className="text-[7px] text-gray-400">48 / 51 Units leased</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-primary rounded-full" style={{ width: '94.2%' }} />
                </div>
              </div>

              {/* Rent Collection */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Rent Collection</span>
                <div className="mt-1">
                  <h3 className="text-lg font-black text-brand-primary">92.5%</h3>
                  <span className="text-[7px] text-gray-400">$124,500 collected</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-secondary rounded-full" style={{ width: '92.5%' }} />
                </div>
              </div>

              {/* Revenue Analytics */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">MTD Revenue</span>
                <div className="mt-1">
                  <h3 className="text-lg font-black">$142,300</h3>
                  <span className="text-[7px] text-emerald-500 font-semibold">↑ 8.4% YoY increase</span>
                </div>
                <span className="text-[7px] text-gray-500">Gross rental analytics</span>
              </div>

              {/* Active Maintenance */}
              <div className="p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Maintenance Load</span>
                <div className="mt-1">
                  <h3 className="text-lg font-black text-amber-500">5 Open</h3>
                  <span className="text-[7px] text-gray-400">2 flagged as urgent</span>
                </div>
                <span className="text-[7px] text-gray-500">Avg. 4.2h resolution speed</span>
              </div>
            </div>

            {/* 2. Charts & Analytics Loop */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {/* Property Performance Bar Chart */}
              <div className="lg:col-span-2 p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Property Performance (MTD Revenue)</span>
                  <span className="text-[8px] text-gray-500 font-semibold">Jul 2026</span>
                </div>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-gray-300">
                      <span className="font-medium">Mountain Peak Lodge (Aspen)</span>
                      <span className="font-bold text-brand-primary">$68,500</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-primary rounded-full" style={{ width: '85%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-gray-300">
                      <span className="font-medium">Sunset Ocean Villa (Malibu)</span>
                      <span className="font-bold text-brand-secondary">$42,300</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-secondary rounded-full" style={{ width: '55%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-gray-300">
                      <span className="font-medium">Glass Skyline Loft (NYC)</span>
                      <span className="font-bold text-brand-accent">$31,500</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-accent rounded-full" style={{ width: '40%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Maintenance Request Panel */}
              <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 flex flex-col justify-between">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">Maintenance Queue</span>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-white/5 border border-white/5 flex justify-between items-center text-[9px]">
                    <div>
                      <p className="font-bold text-gray-300">HVAC Failure - Apt 4B</p>
                      <p className="text-[7px] text-gray-500">Sarah Jenkins • Peak Lodge</p>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-500 font-bold text-[7px] uppercase">Urgent</span>
                  </div>
                  <div className="p-2 rounded bg-white/5 border border-white/5 flex justify-between items-center text-[9px]">
                    <div>
                      <p className="font-bold text-gray-300">Leaky Faucet - Unit 12</p>
                      <p className="text-[7px] text-gray-500">Unassigned • Skyline Loft</p>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-bold text-[7px] uppercase">Normal</span>
                  </div>
                </div>
                <button className="w-full py-1.5 rounded bg-white/5 border border-white/10 hover:border-white/20 text-[9px] font-bold transition-all text-center cursor-pointer">
                  Manage Tickets (5)
                </button>
              </div>
            </div>

            {/* 3. Tenant Management & Vacancy Tracker */}
            <div className="p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider">Tenant Directory & Vacancies</span>
                <span className="text-[8px] text-brand-primary font-bold hover:underline cursor-pointer">Export Ledger</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[9px]">
                  <thead>
                    <tr className="text-gray-500 uppercase tracking-wider font-bold border-b border-white/5">
                      <th className="pb-2">Property Unit</th>
                      <th className="pb-2">Tenant</th>
                      <th className="pb-2">Rent Status</th>
                      <th className="pb-2">Lease End</th>
                      <th className="pb-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr className="hover:bg-white/[0.01]">
                      <td className="py-2.5 font-bold">Peak Lodge - Apt 3A</td>
                      <td className="py-2.5 text-gray-300">Sarah Jenkins</td>
                      <td className="py-2.5">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold text-[7px] uppercase">Paid</span>
                      </td>
                      <td className="py-2.5 text-gray-400">Oct 12, 2026</td>
                      <td className="py-2.5 text-right">
                        <span className="text-brand-primary font-bold hover:underline cursor-pointer">Manage</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-white/[0.01]">
                      <td className="py-2.5 font-bold">Sunset Villa - Unit B</td>
                      <td className="py-2.5 text-gray-300">Marcus Thorne</td>
                      <td className="py-2.5">
                        <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-500 font-bold text-[7px] uppercase">Overdue</span>
                      </td>
                      <td className="py-2.5 text-gray-400">Dec 01, 2026</td>
                      <td className="py-2.5 text-right">
                        <span className="text-brand-accent font-bold hover:underline cursor-pointer">Remind</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-white/[0.01]">
                      <td className="py-2.5 font-bold">Skyline Loft - Unit 12</td>
                      <td className="py-2.5 text-amber-500 font-bold">Vacant</td>
                      <td className="py-2.5 text-gray-500">-- ($4,200/mo)</td>
                      <td className="py-2.5 text-gray-500">Immediate</td>
                      <td className="py-2.5 text-right">
                        <button className="px-2 py-0.5 rounded bg-brand-primary hover:bg-brand-primary-hover text-white text-[8px] font-bold shadow-glow-primary transition-colors cursor-pointer">
                          List Unit
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      );

    case 'btn-neon-pulse':
      return (
        <button className="relative px-6 py-3 font-semibold text-white transition-all duration-300 rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.4)] cursor-pointer">
          Explore Platform
        </button>
      );
      
    case 'btn-dual-gradient':
      return (
        <button className="px-6 py-3 font-bold text-white transition-all duration-300 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-brand-primary/20 cursor-pointer">
          Get Started Free
        </button>
      );
      
    case 'btn-glass-border':
      return (
        <button className="px-6 py-3 font-medium text-gray-200 transition-all duration-300 border bg-white/5 border-white/10 rounded-xl hover:border-brand-primary hover:text-white hover:bg-brand-primary/5 hover:shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.15)] cursor-pointer">
          Live Preview
        </button>
      );
      
    case 'card-pricing-premium':
      return (
        <div className="w-full max-w-sm p-8 transition-all duration-500 border rounded-3xl glass border-white/10 hover:border-brand-primary/30 hover:shadow-glow-primary group">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-semibold tracking-wider uppercase text-gray-400">Pro Plan</span>
            <span className="px-3 py-1 text-xs font-bold text-white rounded-full bg-brand-primary shadow-glow-primary">
              Popular
            </span>
          </div>
          <div className="flex items-baseline mb-6 text-white">
            <span className="text-5xl font-extrabold tracking-tight">$49</span>
            <span className="ml-1 text-xl font-semibold text-gray-400">/mo</span>
          </div>
          <p className="mb-8 text-gray-400 text-sm leading-relaxed">
            Complete access to our design system assets, Figma sync tools, and infinite exports.
          </p>
          <ul className="space-y-4 mb-8 text-gray-300 text-sm">
            <li className="flex items-center gap-3">
              <span className="text-brand-accent">✓</span> Infinite Figma Imports
            </li>
            <li className="flex items-center gap-3">
              <span className="text-brand-accent">✓</span> Dynamic CSS Customizers
            </li>
            <li className="flex items-center gap-3">
              <span className="text-brand-accent">✓</span> 100+ Custom Components
            </li>
          </ul>
          <button className="w-full py-3.5 font-semibold text-white rounded-2xl bg-brand-primary hover:bg-brand-primary-hover transition-all duration-300 shadow-glow-primary hover:shadow-[0_0_25px_rgba(var(--brand-primary-rgb),0.35)] cursor-pointer">
            Upgrade to Pro
          </button>
        </div>
      );
      
    case 'card-feature-glow':
      return (
        <div className="p-8 transition-all duration-500 border rounded-3xl bg-gray-900/40 border-white/5 hover:border-white/10 hover:bg-gray-900/60 hover:-translate-y-1 group max-w-sm">
          <div className="inline-flex justify-center items-center w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary mb-6 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-primary/20 shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.1)]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">Lightning Performance</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Compile CSS variables, purge unused classes, and inject optimized assets instantly into your web app in milliseconds.
          </p>
        </div>
      );
      
    case 'form-newsletter-sleek':
      return (
        <div className="w-full max-w-xl p-8 rounded-3xl glass border-white/5">
          <h3 className="text-lg font-bold text-white mb-2">Subscribe to our dispatch</h3>
          <p className="text-gray-400 text-sm mb-6">Stay up to date with fresh UI releases, Figma assets, and CSS generator tips.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="designers@agency.com" 
              className="flex-1 px-4 py-3 text-sm text-white bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
              onClick={(e) => e.stopPropagation()}
            />
            <button className="px-6 py-3 text-sm font-semibold text-white rounded-2xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all duration-300 cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      );
      
    case 'form-login-card':
      return (
        <div className="w-full max-w-md p-8 border rounded-3xl glass border-white/10 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-white">Welcome Back</h2>
            <p className="text-sm text-gray-400 mt-1">Sign in to sync your brand color palettes</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
              <input type="email" placeholder="you@domain.com" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25 transition-all text-sm" onClick={(e) => e.stopPropagation()} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Password</label>
                <span className="text-xs text-brand-secondary hover:underline cursor-pointer">Forgot password?</span>
              </div>
              <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25 transition-all text-sm" onClick={(e) => e.stopPropagation()} />
            </div>
            
            <button className="w-full py-3.5 mt-2 font-bold text-white rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 shadow-glow-primary transition-all duration-300 cursor-pointer">
              Access Account
            </button>
          </div>
        </div>
      );
      
    case 'hero-premium-glow':
      return (
        <div className="text-center py-10 px-6 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
            Now Syncs Directly with Figma
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Personalize UI templates with your <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">Brand Colors</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Generate bespoke components and layouts tailored to your hex palette in one click.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button className="px-6 py-3 text-sm font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
              Browse Assets
            </button>
            <button className="px-6 py-3 text-sm font-semibold text-gray-300 rounded-xl border border-white/10 bg-white/5 hover:border-brand-primary hover:text-white transition-all cursor-pointer">
              Watch Demo
            </button>
          </div>
        </div>
      );
      
    case 'nav-glassmorphic-sticky':
      return (
        <header className="w-full border border-white/10 rounded-2xl glass p-1 max-w-md">
          <div className="px-4 h-12 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-black text-white text-xs">
                P
              </div>
              <span className="font-extrabold text-white text-xs tracking-tight">PaletteKit</span>
            </div>
            <nav className="flex items-center gap-3 text-[10px] font-medium text-gray-400">
              <span className="hover:text-brand-primary cursor-pointer">Kits</span>
              <span className="hover:text-brand-primary cursor-pointer">Pricing</span>
            </nav>
            <button className="px-3 py-1.5 text-[9px] font-bold text-white rounded-lg bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer">
              Sync
            </button>
          </div>
        </header>
      );
  }

  // 2. Generic High-Fidelity Fallbacks Grouped by Category (for generated 100 assets)
  const category = id.split('-')[0]; // extracts 'hero', 'dashboard', 'buttons', etc.
  
  // Format naming label (e.g. "hero-1" -> "Interactive Hero Layout")
  const num = id.split('-')[1] || '';
  const labelText = `Asset #${num}`;

  switch (category) {
    case 'buttons':
      return (
        <div className="flex flex-col items-center gap-2">
          <button className="px-6 py-2.5 text-xs font-bold text-white rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary shadow-md hover:scale-105 active:scale-95 transition-all duration-300">
            {labelText} Button
          </button>
          <span className="text-[9px] text-gray-500 font-semibold font-mono">React + Tailwind v4</span>
        </div>
      );

    case 'cards':
      return (
        <div className="w-full max-w-[240px] p-5 border border-white/5 bg-gray-900/40 rounded-2xl glass hover:border-brand-primary/20 transition-all duration-300 space-y-3">
          <div className="w-7 h-7 rounded bg-brand-primary/10 text-brand-primary flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-white font-bold text-xs">{labelText} Title</h4>
            <p className="text-gray-500 text-[10px] leading-relaxed mt-1">Generic customizable card grid block item preview.</p>
          </div>
        </div>
      );

    case 'hero':
      return (
        <div className="w-full max-w-[260px] p-6 border border-white/5 bg-gray-950/20 rounded-2xl text-center space-y-4">
          <span className="px-2 py-0.5 rounded text-[8px] font-bold bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
            HERO WORKSPACE
          </span>
          <h4 className="text-white font-black text-xs leading-snug">{labelText} Header Title</h4>
          <div className="flex justify-center gap-1.5">
            <span className="w-10 h-4.5 rounded bg-brand-primary"></span>
            <span className="w-10 h-4.5 rounded bg-white/5 border border-white/10"></span>
          </div>
        </div>
      );

    case 'dashboard':
      return (
        <div className="w-full max-w-[240px] p-4 border border-white/5 bg-gray-900/30 rounded-2xl space-y-3">
          <div className="flex justify-between items-center text-[9px] font-bold text-gray-500 uppercase">
            <span>{labelText}</span>
            <span className="text-brand-accent flex items-center gap-0.5"><TrendingUp className="w-3 h-3" /> +12%</span>
          </div>
          <div className="text-lg font-black text-white tracking-tight">$24,850</div>
          <div className="h-6 w-full flex items-end gap-1.5">
            <span className="h-3 flex-1 rounded-sm bg-brand-primary/20"></span>
            <span className="h-4 flex-1 rounded-sm bg-brand-primary/40"></span>
            <span className="h-5 flex-1 rounded-sm bg-brand-primary"></span>
            <span className="h-6 flex-1 rounded-sm bg-brand-secondary"></span>
          </div>
        </div>
      );

    case 'pricing':
      return (
        <div className="w-full max-w-[200px] p-5 border border-white/10 rounded-2xl bg-gray-950/40 text-center space-y-4">
          <span className="text-[9px] font-extrabold uppercase text-gray-500 tracking-wider block">Standard Kit</span>
          <div className="text-2xl font-black text-white">$29</div>
          <ul className="space-y-1.5 text-[9px] text-gray-400">
            <li className="flex items-center gap-1.5 justify-center"><Check className="w-3 h-3 text-brand-accent" /> Custom Variables</li>
            <li className="flex items-center gap-1.5 justify-center"><Check className="w-3 h-3 text-brand-accent" /> Figma Bindings</li>
          </ul>
          <span className="block w-full py-1.5 text-[9px] font-bold text-white rounded bg-brand-primary">Upgrade</span>
        </div>
      );

    case 'landing': // landing-pages
      return (
        <div className="w-full max-w-[260px] border border-white/5 rounded-2xl overflow-hidden bg-gray-950/40 p-2 space-y-2">
          {/* Top Bar */}
          <div className="h-3 w-full bg-white/5 rounded-lg flex items-center px-2 justify-between">
            <span className="w-3 h-1 rounded bg-brand-primary"></span>
            <span className="w-3 h-1 rounded bg-gray-500"></span>
          </div>
          {/* Hero */}
          <div className="h-10 w-full rounded bg-brand-primary/10 border border-brand-primary/10 flex items-center justify-center">
            <span className="text-[9px] font-bold text-brand-primary">{labelText} Mock</span>
          </div>
          {/* Grids */}
          <div className="grid grid-cols-3 gap-1.5">
            <span className="h-6 rounded bg-white/5 border border-white/5"></span>
            <span className="h-6 rounded bg-white/5 border border-white/5"></span>
            <span className="h-6 rounded bg-white/5 border border-white/5"></span>
          </div>
        </div>
      );

    case 'mobile': // mobile-ui
      return (
        <div className="w-[150px] h-[220px] border border-white/10 bg-gray-950/60 rounded-3xl p-3 flex flex-col justify-between shadow-lg relative">
          {/* Status bar */}
          <div className="flex justify-between items-center text-[7px] text-gray-500">
            <span>9:41</span>
            <span className="w-6 h-1 bg-white/10 rounded-full"></span>
          </div>
          
          {/* Mobile Screen content */}
          <div className="space-y-2 my-auto">
            <span className="block text-[8px] font-extrabold text-white text-center leading-tight truncate">{labelText} Screen</span>
            <div className="w-full h-12 rounded bg-brand-primary/10 border border-brand-primary/20 flex flex-col justify-center items-center gap-1.5">
              <span className="w-8 h-2 rounded bg-brand-primary"></span>
              <span className="w-12 h-1 bg-white/10 rounded"></span>
            </div>
            <div className="w-full h-8 rounded bg-white/5 border border-white/10"></div>
          </div>
          
          {/* Tab bar */}
          <div className="flex justify-around items-center border-t border-white/5 pt-2">
            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
            <span className="w-2 h-2 rounded-full bg-gray-500"></span>
            <span className="w-2 h-2 rounded-full bg-gray-500"></span>
          </div>
        </div>
      );

    case 'icons':
      return (
        <div className="grid grid-cols-2 gap-3 p-4 border border-white/5 rounded-2xl bg-gray-900/30">
          <div className="w-8 h-8 rounded-lg bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
            <Settings className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div className="w-8 h-8 rounded-lg bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary">
            <User className="w-4 h-4" />
          </div>
          <div className="w-8 h-8 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
            <Zap className="w-4 h-4" />
          </div>
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400">
            <Bookmark className="w-4 h-4" />
          </div>
        </div>
      );

    case 'illustrations':
      return (
        <div className="w-[160px] h-[100px] rounded-2xl border border-white/5 bg-gray-900/20 relative overflow-hidden flex items-center justify-center">
          {/* Glowing abstract graphic details */}
          <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_left,rgba(var(--brand-primary-rgb),0.15),transparent_80%)"></div>
          <svg className="w-20 h-20 opacity-80" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="30" fill="url(#illust-grad)" />
            <rect x="25" y="45" width="50" height="10" rx="5" fill="var(--brand-secondary)" transform="rotate(-15 50 50)" />
            <defs>
              <linearGradient id="illust-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--brand-primary)" />
                <stop offset="1" stopColor="var(--brand-accent)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute bottom-2 text-[8px] font-bold text-gray-500 uppercase tracking-widest">{labelText} Art</div>
        </div>
      );

    default:
      return <div className="text-gray-400 text-xs">Asset preview not found</div>;
  }
};
export default AssetPreviewRenderer;
