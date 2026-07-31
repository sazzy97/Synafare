'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, AlertCircle, MailCheck } from 'lucide-react';
import Button from '@/components/ui/Button';
import { supabase } from '@/utils/supabaseClient';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg('Reset instructions sent! Please check your email inbox.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-[#030712] relative overflow-hidden p-6 noise-bg">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-secondary/5 blur-[120px] pointer-events-none"></div>

      {/* Top Bar */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center z-10">
        <Link href="/login" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>
      </div>

      {/* Center Auth Card */}
      <div className="w-full flex items-center justify-center py-12 z-10 text-left">
        <div className="w-full max-w-md p-8 border rounded-3xl glass border-white/10 shadow-2xl relative">
          
          {/* Header */}
          <div className="text-center mb-8 space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 group mb-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-black text-white text-sm">
                P
              </div>
              <span className="font-extrabold text-white text-base tracking-tight group-hover:text-brand-primary transition-colors">
                PaletteKit
              </span>
            </Link>
            <h2 className="text-2xl font-black text-white tracking-tight">Reset Password</h2>
            <p className="text-gray-400 text-xs leading-relaxed">
              Enter your email address and we'll send you instructions to reset your password.
            </p>
          </div>

          {/* Success / Error Boxes */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-2.5 text-red-400 text-xs leading-relaxed">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg ? (
            <div className="p-6 bg-brand-primary/10 border border-brand-primary/20 rounded-2xl text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/15 flex items-center justify-center text-brand-primary mx-auto">
                <MailCheck className="w-6 h-6 animate-pulse" />
              </div>
              <p className="text-gray-300 text-xs leading-relaxed">{successMsg}</p>
              <Link href="/login" className="block pt-2">
                <Button variant="outline" size="sm" className="w-full">
                  Return to Login
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25 transition-all text-xs"
                />
              </div>

              <Button 
                type="submit"
                disabled={loading}
                variant="primary" 
                size="md" 
                className="w-full pt-3.5 pb-3.5 mt-2 bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 shadow-glow-primary flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending Reset Link...</span>
                  </>
                ) : (
                  <span>Send Reset Link</span>
                )}
              </Button>
            </form>
          )}

        </div>
      </div>

      {/* Footer copyright */}
      <div className="w-full max-w-7xl mx-auto text-center text-[10px] text-gray-600 z-10">
        &copy; {new Date().getFullYear()} PaletteKit. Secure authentication powered by Supabase.
      </div>
    </div>
  );
}
