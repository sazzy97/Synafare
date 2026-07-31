const FOOTER_SOLUTIONS = [
  { label: 'Marketplace', href: 'https://marketplace.synafare.com/' },
  { label: 'Installers', href: 'https://synafare.com/solutions/installers' },
  { label: 'Suppliers', href: 'https://synafare.com/solutions/suppliers' },
  { label: 'Distributors', href: 'https://synafare.com/solutions/distributors' },
  { label: 'Credit & Financing', href: 'https://synafare.com/solutions/credit-and-financing' },
];

const FOOTER_CONTACT = [
  { label: 'LinkedIn', href: 'https://linkedin.com/company/synafare' },
  { label: 'X (Twitter)', href: 'https://twitter.com/synafare' },
  { label: 'Instagram', href: 'https://instagram.com/synafare' },
  { label: 'Facebook', href: 'https://facebook.com/synafare' },
];

const FOOTER_COMPANY = [
  { label: 'About Us', href: 'https://synafare.com' },
  { label: 'Contact Us', href: 'https://synafare.com/contact-us' },
  { label: 'Blog', href: 'https://synafare.com' },
  { label: 'Careers', href: 'https://synafare.com' },
];

export default function SynafareFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="syn-footer" role="contentinfo">
      {/* CSS-only hover for footer links — no event handlers needed in Server Component */}
      <style>{`
        .syn-footer-link {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          transition: color 0.2s;
          white-space: nowrap;
        }
        .syn-footer-link:hover {
          color: var(--syn-yellow);
        }
        .syn-footer-legal-link {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.4);
          text-decoration: none;
          transition: color 0.2s;
        }
        .syn-footer-legal-link:hover {
          color: var(--syn-yellow);
          text-decoration: underline;
        }
        @media (min-width: 768px) {
          .syn-footer-inner {
            grid-template-columns: 1.5fr 1fr 1fr 1fr !important;
          }
        }
      `}</style>

      <div className="syn-container">
        {/* Top section */}
        <div
          className="syn-footer-inner"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '40px',
            paddingTop: '64px',
            paddingBottom: '48px',
          }}
        >
          {/* Brand column */}
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://synafare.com/icons/logo-green.svg"
              alt="Synafare"
              width={108}
              height={68}
              style={{ height: '52px', width: 'auto', marginBottom: '16px' }}
            />
            <p
              style={{
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.65,
                maxWidth: '280px',
                marginBottom: '20px',
              }}
            >
              The backbone for solar trade across Africa. Connecting installers,
              distributors, and manufacturers in one operating system.
            </p>
            <a
              href="mailto:hello@synafare.com"
              className="syn-footer-link"
              style={{ fontWeight: 500, color: 'var(--syn-yellow)' }}
            >
              hello@synafare.com
            </a>
          </div>

          {/* Solutions */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--syn-font-display)',
                fontWeight: 700,
                fontSize: '0.9375rem',
                color: 'var(--syn-white)',
                marginBottom: '20px',
              }}
            >
              Solutions
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FOOTER_SOLUTIONS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="syn-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--syn-font-display)',
                fontWeight: 700,
                fontSize: '0.9375rem',
                color: 'var(--syn-white)',
                marginBottom: '20px',
              }}
            >
              Company
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FOOTER_COMPANY.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="syn-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--syn-font-display)',
                fontWeight: 700,
                fontSize: '0.9375rem',
                color: 'var(--syn-white)',
                marginBottom: '20px',
              }}
            >
              Follow Us
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FOOTER_CONTACT.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="syn-footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '24px',
            paddingBottom: '32px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)' }}>
            © {year} Synafare. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Use'].map((label) => (
              <a
                key={label}
                href="https://synafare.com"
                className="syn-footer-legal-link"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
