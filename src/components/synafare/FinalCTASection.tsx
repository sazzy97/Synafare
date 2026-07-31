import ScrollReveal from '@/components/synafare/ScrollReveal';

export default function FinalCTASection() {
  return (
    <section
      id="get-started"
      aria-labelledby="cta-heading"
      className="syn-cta-section syn-section"
    >
      <div className="syn-container" style={{ position: 'relative' }}>
        <div
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <ScrollReveal>
            {/* Eyebrow */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '999px',
                background: 'rgba(233,184,78,0.12)',
                border: '1px solid rgba(233,184,78,0.25)',
                marginBottom: '28px',
              }}
            >
              <span style={{ color: 'var(--syn-yellow)', fontSize: '1rem' }}>⚡</span>
              <span
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--syn-yellow)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                Start in minutes
              </span>
            </div>

            <h2
              id="cta-heading"
              className="syn-cta-heading"
            >
              Close More Deals.<br />
              Keep Projects Moving.
            </h2>

            <p
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.6,
                color: 'rgba(255,255,255,0.8)',
                marginBottom: '40px',
                maxWidth: '560px',
                margin: '16px auto 40px',
              }}
            >
              With Synafare&apos;s credit option, you&apos;re not just an installer —
              you&apos;re a business partner making solar adoption seamless. Experience
              faster decisions, smoother cash flow, and more completed projects.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '14px',
                justifyContent: 'center',
              }}
            >
              <a
                id="final-cta-apply-btn"
                href="https://app.synafare.com/signup"
                className="syn-btn-primary"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '1rem', padding: '16px 36px' }}
              >
                Get Started Today
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a
                id="final-cta-demo-btn"
                href="https://wa.me/2347077688113"
                className="syn-btn-outline"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '1rem', padding: '16px 36px' }}
              >
                Book a Demo
              </a>
            </div>

            {/* Micro-trust */}
            <div
              style={{
                marginTop: '40px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '24px',
              }}
            >
              {[
                'No collateral required',
                'Approved in 24–48 hrs',
                'Cancel anytime',
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '0.875rem',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--syn-yellow)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Decorative floating circles */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-60px',
            left: '-60px',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(233,184,78,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-80px',
            right: '-80px',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(27,67,50,0.5) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </section>
  );
}
