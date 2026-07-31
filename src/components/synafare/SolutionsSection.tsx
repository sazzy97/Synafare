import ScrollReveal from '@/components/synafare/ScrollReveal';

const SOLUTIONS = [
  {
    id: 'get-financing',
    icon: '💰',
    tag: 'For Installers',
    tagBg: 'rgba(233,184,78,0.12)',
    tagColor: 'var(--syn-yellow-2)',
    title: 'Get Financing',
    subtitle: 'Buy Now, Pay Later for solar equipment',
    description:
      'Bridge the gap between winning a project and getting paid. Access BNPL credit lines built specifically for solar installers — no collateral, fast approval.',
    bullets: [
      'Flexible repayment tied to project cycles',
      'Finance up to ₦10M per transaction',
      'Approval in as little as 24 hours',
      'No hidden fees or middleman markups',
    ],
    cta: 'Apply for Credit',
    href: 'https://app.synafare.com/signup',
    external: true,
    accentColor: 'var(--syn-yellow)',
  },
  {
    id: 'buy-solar-products',
    icon: '🛒',
    tag: 'For Buyers',
    tagBg: 'var(--syn-green-light)',
    tagColor: 'var(--syn-green-2)',
    title: 'Buy Solar Products',
    subtitle: 'Source from verified distributors & manufacturers',
    description:
      'Compare pricing from vetted suppliers in real time, with transparent warranties and quality guarantees. Find every product you need in one connected marketplace.',
    bullets: [
      'Real-time pricing from multiple suppliers',
      'Verified product warranties & quality checks',
      'Track orders from purchase to delivery',
      'Manage inventory from one dashboard',
    ],
    cta: 'Explore Marketplace',
    href: 'https://marketplace.synafare.com/',
    external: true,
    accentColor: 'var(--syn-green-2)',
  },
  {
    id: 'sell-solar-products',
    icon: '📦',
    tag: 'For Sellers',
    tagBg: 'rgba(27,67,50,0.08)',
    tagColor: 'var(--syn-green-3)',
    title: 'Sell Solar Products',
    subtitle: 'List inventory to installers across Africa',
    description:
      'Reach thousands of verified solar installers and distributors. List your inventory, manage orders, track payments, and grow your distribution without extra overhead.',
    bullets: [
      'List to verified installers across Africa',
      'Real-time inventory management',
      'Secure, traceable order fulfilment',
      'Expand market share without middlemen',
    ],
    cta: 'List Your Products',
    href: 'https://marketplace.synafare.com/',
    external: true,
    accentColor: 'var(--syn-green-3)',
  },
];

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      style={{
        background: 'var(--syn-green-bg)',
        position: 'relative',
        padding: '100px 0',
      }}
    >
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="syn-grid-bg"
        style={{ position: 'absolute', inset: 0, opacity: 0.5 }}
      />

      <div className="syn-container" style={{ position: 'relative' }}>
        {/* Header */}
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p className="syn-section-tag">What You Can Do</p>
            <h2
              id="solutions-heading"
              className="syn-heading-xl"
              style={{ color: 'var(--syn-black)', maxWidth: '640px', margin: '0 auto' }}
            >
              Everything Your Solar Business Needs
            </h2>
            <p
              className="syn-body"
              style={{ marginTop: '16px', maxWidth: '520px', margin: '16px auto 0' }}
            >
              Whether you're installing, sourcing, or selling — Synafare has the
              right tool to keep your business moving.
            </p>
          </div>
        </ScrollReveal>

        {/* Cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '24px',
          }}
        >
          {SOLUTIONS.map((sol, i) => (
            <ScrollReveal
              key={sol.id}
              delay={(i * 100) as 0 | 100 | 200 | 300 | 400 | 500 | 600}
            >
              <div className="syn-solution-card">
                {/* Icon */}
                <div className="syn-solution-icon" aria-hidden="true">
                  <span style={{ fontSize: '1.5rem' }}>{sol.icon}</span>
                </div>

                {/* Tag */}
                <span
                  className="syn-badge"
                  style={{
                    background: sol.tagBg,
                    color: sol.tagColor,
                    marginBottom: '16px',
                    alignSelf: 'flex-start',
                  }}
                >
                  {sol.tag}
                </span>

                {/* Title */}
                <h3
                  className="syn-heading-md"
                  style={{ marginBottom: '8px', color: 'var(--syn-black)' }}
                >
                  {sol.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: sol.accentColor,
                    fontWeight: 600,
                    marginBottom: '14px',
                  }}
                >
                  {sol.subtitle}
                </p>

                {/* Description */}
                <p className="syn-body" style={{ marginBottom: '20px' }}>
                  {sol.description}
                </p>

                {/* Bullets */}
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    flex: 1,
                  }}
                >
                  {sol.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '0.9rem',
                        color: 'var(--syn-black-sub)',
                        lineHeight: '1.5',
                      }}
                    >
                      <span
                        style={{
                          marginTop: '3px',
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          background: sol.accentColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          opacity: sol.accentColor === 'var(--syn-yellow)'
                            ? 0.9
                            : 1,
                        }}
                        aria-hidden="true"
                      >
                        <svg
                          width="9"
                          height="9"
                          viewBox="0 0 12 12"
                          fill="none"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="2 6.5 5 9.5 10 3" />
                        </svg>
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  id={`solutions-${sol.id}-btn`}
                  href={sol.href}
                  target={sol.external ? '_blank' : undefined}
                  rel={sol.external ? 'noopener noreferrer' : undefined}
                  className="syn-btn-primary"
                  style={{
                    background: sol.accentColor === 'var(--syn-yellow)'
                      ? 'var(--syn-yellow)'
                      : sol.accentColor,
                    borderColor: sol.accentColor === 'var(--syn-yellow)'
                      ? 'var(--syn-yellow)'
                      : sol.accentColor,
                    color: sol.accentColor === 'var(--syn-yellow)'
                      ? 'var(--syn-black)'
                      : 'white',
                    width: '100%',
                    justifyContent: 'center',
                    marginTop: 'auto',
                  }}
                >
                  {sol.cta}
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
