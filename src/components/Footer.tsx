import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-gray-100 bg-gray-50 text-gray-500 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center font-black text-white text-sm">
                P
              </div>
              <span className="font-extrabold text-gray-900 text-lg tracking-tight group-hover:text-brand-primary transition-colors">
                PaletteKit
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              The fastest way to preview, customize, and export production-grade UI components matched to your exact brand colors.
            </p>
            <div className="flex gap-3 pt-1">
              {['Twitter', 'Discord', 'Figma'].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 hover:border-brand-primary/40 hover:text-gray-800 bg-white cursor-pointer text-xs font-medium transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Assets */}
          <div>
            <h4 className="text-gray-900 font-bold text-xs uppercase tracking-wider mb-5">Assets</h4>
            <ul className="space-y-3 text-sm">
              {['Buttons', 'Pricing Tables', 'Auth Screens', 'Hero Headers'].map((item) => (
                <li key={item}>
                  <Link href="/browse" className="hover:text-gray-900 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-gray-900 font-bold text-xs uppercase tracking-wider mb-5">Resources</h4>
            <ul className="space-y-3 text-sm">
              {['Documentation', 'Figma Syncing', 'Export Utilities', 'Releases'].map((item) => (
                <li key={item}>
                  <span className="hover:text-gray-900 transition-colors cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gray-900 font-bold text-xs uppercase tracking-wider mb-5">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><span className="hover:text-gray-900 transition-colors cursor-pointer">About Us</span></li>
              <li><span className="hover:text-gray-900 transition-colors cursor-pointer">Careers</span></li>
              <li><Link href="/pricing" className="hover:text-gray-900 transition-colors">Pricing</Link></li>
              <li><span className="hover:text-gray-900 transition-colors cursor-pointer">Terms &amp; Privacy</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <div>
            &copy; {new Date().getFullYear()} PaletteKit Inc. All rights reserved.
          </div>
          <div className="flex gap-5">
            <span className="hover:text-gray-700 cursor-pointer transition-colors">Security</span>
            <span className="hover:text-gray-700 cursor-pointer transition-colors">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
