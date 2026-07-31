'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Home', href: '/synafare' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Contact Us', href: 'https://synafare.com/contact-us' },
];

const SOLUTIONS = [
  { label: 'Installers', href: 'https://synafare.com/solutions/installers', desc: 'Source, finance & manage projects' },
  { label: 'Distributors', href: 'https://synafare.com/solutions/distributors', desc: 'List inventory, grow sales' },
  { label: 'Credit & Financing', href: 'https://synafare.com/solutions/credit-and-financing', desc: 'BNPL built for solar' },
  { label: 'Suppliers', href: 'https://synafare.com/solutions/suppliers', desc: 'Connect with the ecosystem' },
];

export default function SynafareNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        id="synafare-navbar"
        className={`syn-navbar${scrolled ? ' scrolled' : ''}`}
        role="banner"
      >
        <nav className="syn-container" aria-label="Main navigation">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '14px',
              paddingBottom: '14px',
            }}
          >
            {/* Logo */}
            <Link href="/synafare" aria-label="Synafare homepage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://synafare.com/icons/logo.svg"
                alt="Synafare"
                width={72}
                height={44}
                style={{ width: '68px', height: 'auto' }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                  const fallback = e.currentTarget.nextSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              <span
                style={{
                  display: 'none',
                  fontFamily: 'var(--syn-font-display)',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  color: '#fff',
                  letterSpacing: '-0.02em',
                }}
              >
                Synafare
              </span>
            </Link>

            {/* Desktop nav */}
            <div
              className="syn-desktop-nav"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '32px',
              }}
            >
              <style>{`
                @media (min-width: 1024px) {
                  .syn-desktop-nav { display: flex !important; }
                }
              `}</style>

              <Link
                href="/synafare"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--syn-yellow)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                Home
              </Link>

              {/* Solutions dropdown */}
              <div style={{ position: 'relative' }}>
                <button
                  id="solutions-menu-btn"
                  aria-haspopup="true"
                  aria-expanded={solutionsOpen}
                  onClick={() => setSolutionsOpen((o) => !o)}
                  onBlur={() => setTimeout(() => setSolutionsOpen(false), 150)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.9)',
                    padding: 0,
                    fontFamily: 'var(--syn-font-body)',
                    transition: 'color 0.2s',
                  }}
                >
                  Solutions
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transform: solutionsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {solutionsOpen && (
                  <div
                    role="menu"
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      left: '-16px',
                      background: 'rgba(0,17,10,0.97)',
                      border: '1px solid rgba(233,184,78,0.2)',
                      borderRadius: '12px',
                      padding: '8px',
                      minWidth: '220px',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    {SOLUTIONS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        role="menuitem"
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        style={{
                          display: 'block',
                          padding: '10px 14px',
                          borderRadius: '8px',
                          textDecoration: 'none',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = 'rgba(233,184,78,0.08)')
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = 'transparent')
                        }
                      >
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            color: '#fff',
                            marginBottom: '2px',
                          }}
                        >
                          {s.label}
                        </span>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            color: 'rgba(255,255,255,0.5)',
                          }}
                        >
                          {s.desc}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="https://synafare.com/contact-us"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.9)',
                  textDecoration: 'none',
                }}
              >
                Contact Us
              </a>
            </div>

            {/* Desktop CTAs */}
            <div
              className="syn-desktop-ctas"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <style>{`
                @media (min-width: 1024px) {
                  .syn-desktop-ctas { display: flex !important; }
                }
              `}</style>
              <a
                href="https://marketplace.synafare.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '8px 18px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.7)',
                  color: '#fff',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.color = '#000';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#fff';
                }}
              >
                Marketplace
              </a>
              <a
                id="nav-signin-btn"
                href="https://app.synafare.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="syn-btn-primary"
                style={{ padding: '8px 22px', fontSize: '0.875rem' }}
              >
                Sign In
              </a>
            </div>

            {/* Mobile menu toggle */}
            <div
              className="syn-mobile-toggle"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <style>{`
                @media (min-width: 1024px) {
                  .syn-mobile-toggle { display: none !important; }
                }
              `}</style>
              <a
                href="https://app.synafare.com/login"
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.7)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                Login
              </a>
              <a
                href="https://app.synafare.com/signup"
                className="syn-btn-primary"
                style={{ padding: '6px 14px', fontSize: '0.75rem' }}
              >
                Sign Up
              </a>
              <button
                id="mobile-menu-btn"
                aria-label="Toggle mobile menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((o) => !o)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#fff',
                  padding: '6px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'background 0.2s',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {mobileOpen
                    ? <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>
                    : <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>
                  }
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`syn-mobile-menu${mobileOpen ? ' open' : ''}`}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://synafare.com/icons/logo.svg"
            alt="Synafare"
            width={60}
            height={37}
            style={{ height: '37px', width: 'auto' }}
          />
          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              padding: '8px',
              cursor: 'pointer',
              display: 'flex',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <nav style={{ flex: 1 }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block',
                padding: '16px 0',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                color: '#fff',
                fontFamily: 'var(--syn-font-display)',
                fontSize: '1.125rem',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a
            href="https://marketplace.synafare.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="syn-btn-outline"
            style={{ width: '100%', textAlign: 'center', justifyContent: 'center' }}
          >
            Explore Marketplace
          </a>
          <a
            href="https://app.synafare.com/signup"
            className="syn-btn-primary"
            style={{ width: '100%', textAlign: 'center', justifyContent: 'center' }}
          >
            Get Started Free
          </a>
        </div>
      </div>
    </>
  );
}
