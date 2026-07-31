import ScrollReveal from '@/components/synafare/ScrollReveal';

const STEPS = [
  {
    num: '01',
    icon: '📝',
    title: 'Apply',
    description:
      'Complete a quick application in minutes. Tell us about your business, your project pipeline, and what equipment you need to purchase.',
    detail: 'No collateral required. No lengthy paperwork.',
  },
  {
    num: '02',
    icon: '✅',
    title: 'Get Approved',
    description:
      'Our team reviews your application and responds within 24–48 hours. We assess your business health, not just your credit score.',
    detail: 'Transparent decision criteria. Fast turnaround.',
  },
  {
    num: '03',
    icon: '🛒',
    title: 'Purchase Inventory',
    description:
      'Use your approved credit line to buy directly from verified manufacturers and distributors on the Synafare marketplace. Compare prices, warranties, and availability in real time.',
    detail: 'Over 500+ solar products from vetted suppliers.',
  },
  {
    num: '04',
    icon: '📈',
    title: 'Grow Revenue',
    description:
      'Complete your projects, collect payments from clients, and build a track record on Synafare. As you grow, your credit limit grows with you.',
    detail: 'Your business history unlocks better terms over time.',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="syn-section"
      style={{ background: 'var(--syn-white)' }}
    >
      <div className="syn-container">
        {/* Header */}
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '72px' }}>
            <p className="syn-section-tag-green">How It Works</p>
            <h2
              id="how-it-works-heading"
              className="syn-heading-xl"
              style={{ color: 'var(--syn-black)' }}
            >
              From Application to Growth —{' '}
              <span style={{ color: 'var(--syn-green-2)' }}>in 4 Steps</span>
            </h2>
            <p
              className="syn-body"
              style={{ maxWidth: '520px', margin: '16px auto 0', textAlign: 'center' }}
            >
              Synafare streamlines the entire journey from financing application to
              completed solar installation.
            </p>
          </div>
        </ScrollReveal>

        {/* Steps */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '32px',
            position: 'relative',
          }}
        >
          {/* Connector line (desktop only, hidden via CSS) */}
          <div
            aria-hidden="true"
            className="syn-steps-connector"
            style={{
              position: 'absolute',
              top: '28px',
              left: '12.5%',
              right: '12.5%',
              height: '2px',
              background: 'linear-gradient(to right, var(--syn-yellow) 0%, rgba(233,184,78,0.2) 100%)',
              zIndex: 0,
            }}
          />
          <style>{`
            @media (max-width: 768px) {
              .syn-steps-connector { display: none; }
            }
          `}</style>

          {STEPS.map((step, i) => (
            <ScrollReveal
              key={step.num}
              delay={(i * 100) as 0 | 100 | 200 | 300 | 400 | 500 | 600}
            >
              <article
                className="syn-how-card"
                style={{ position: 'relative', zIndex: 1 }}
              >
                {/* Step circle */}
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--syn-yellow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--syn-font-display)',
                    fontWeight: 800,
                    fontSize: '1.125rem',
                    color: 'var(--syn-black)',
                    border: '3px solid var(--syn-white)',
                    boxShadow: '0 0 0 2px var(--syn-yellow)',
                    marginBottom: '20px',
                  }}
                  aria-label={`Step ${i + 1}`}
                >
                  {i + 1}
                </div>

                {/* Big step number (decorative) */}
                <div className="syn-step-number" aria-hidden="true">
                  {step.num}
                </div>

                <h3
                  className="syn-heading-md"
                  style={{
                    marginBottom: '12px',
                    color: 'var(--syn-black)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                  }}
                >
                  {step.title}
                </h3>
                <p className="syn-body" style={{ marginBottom: '12px' }}>
                  {step.description}
                </p>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--syn-green-2)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span aria-hidden="true">✦</span>
                  {step.detail}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <ScrollReveal delay={400}>
          <div
            style={{
              marginTop: '64px',
              padding: '40px',
              borderRadius: '16px',
              background: 'var(--syn-green-2)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--syn-font-display)',
                  fontSize: '1.375rem',
                  fontWeight: 700,
                  color: 'var(--syn-white)',
                  marginBottom: '6px',
                }}
              >
                Ready to get started?
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9375rem' }}>
                Join hundreds of solar businesses already scaling with Synafare.
              </p>
            </div>
            <a
              id="how-it-works-cta-btn"
              href="https://app.synafare.com/signup"
              className="syn-btn-primary"
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '14px 32px', fontSize: '0.9375rem', whiteSpace: 'nowrap' }}
            >
              Start Your Application
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
