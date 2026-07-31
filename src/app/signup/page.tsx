'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, Command, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { supabase } from '@/utils/supabaseClient';

const GoogleIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.478 0-6.3-2.823-6.3-6.3 0-3.478 2.822-6.3 6.3-6.3 1.543 0 2.95.556 4.053 1.48L19.22 4.4A10.957 10.957 0 0 0 12.24 2C6.033 2 1 7.033 1 13.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-11.013 0-.746-.067-1.436-.188-2.182H12.24z"/>
  </svg>
);

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.48 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
);

export default function SignupPage() {
  const router = useRouter();

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showOauthConnect, setShowOauthConnect] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg('Account registered successfully! Redirecting to dashboard...');
        setTimeout(() => {
          router.push('/favorites');
          router.refresh();
        }, 1500);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleOauthClick = (provider: string) => {
    setShowOauthConnect(provider);
    setTimeout(() => {
      setShowOauthConnect(null);
    }, 2500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-[#030712] relative overflow-hidden p-6 noise-bg">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-secondary/5 blur-[120px] pointer-events-none"></div>

      {/* Top Bar */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        
        <Link href="/login" className="text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer">
          Already have an account? <span className="text-brand-secondary font-bold hover:underline">Sign In</span>
        </Link>
      </div>

      {/* Center Auth Card */}
      <div className="w-full flex items-center justify-center py-12 z-10">
        <div className="w-full max-w-md p-8 border rounded-3xl glass border-white/10 shadow-2xl relative text-left">
          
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
            <h2 className="text-2xl font-black text-white tracking-tight">Create Account</h2>
            <p className="text-gray-400 text-xs leading-relaxed">
              Register to sync your customized brand palettes across multiple devices.
            </p>
          </div>

          {/* Success / Error Boxes */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-2.5 text-red-400 text-xs leading-relaxed">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-6 p-4 bg-brand-primary/10 border border-brand-primary/20 rounded-2xl flex items-start gap-2.5 text-brand-primary text-xs leading-relaxed">
              <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Jane Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25 transition-all text-xs"
              />
            </div>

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
            
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                  <span>Registering...</span>
                </>
              ) : (
                <span>Register Account</span>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative flex py-5 items-center">
            <div className="flex-grow border-t border-white/5"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-[10px] font-bold uppercase tracking-wider">Or Register With</span>
            <div className="flex-grow border-t border-white/5"></div>
          </div>

          {/* Social Sign Ins */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleOauthClick('GitHub')}
              className="py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold text-gray-300 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </button>
            <button 
              onClick={() => handleOauthClick('Google')}
              className="py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-bold text-gray-300 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <GoogleIcon className="w-4 h-4 text-brand-primary" /> Google
            </button>
          </div>

          {/* Connecting Popup Overlay (Framer style) */}
          {showOauthConnect && (
            <div className="absolute inset-0 bg-gray-950/90 rounded-3xl z-20 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary mb-4 animate-bounce">
                {showOauthConnect === 'Google' ? <GoogleIcon className="w-6 h-6" /> : <GithubIcon className="w-6 h-6" />}
              </div>
              <h4 className="text-white font-bold text-sm">OAuth Handshake Portal</h4>
              <p className="text-gray-400 text-[10px] mt-1.5 max-w-[240px] leading-relaxed">
                Redirecting secure tunnel credentials to the {showOauthConnect} Supabase Auth server...
              </p>
            </div>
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
