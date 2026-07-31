import ScrollReveal from '@/components/synafare/ScrollReveal';

const PARTNERS = [
  { name: 'ClickUp', icon: '⚡' },
  { name: 'Twilio Segment', icon: '📊' },
  { name: 'Dropbox', icon: '📦' },
  { name: 'RingCentral', icon: '📞' },
  { name: 'Stripe', icon: '💳' },
  { name: 'SAP', icon: '🏢' },
  { name: 'SolarMax', icon: '☀️' },
  { name: 'Victron Energy', icon: '🔋' },
  { name: 'Luminous', icon: '⚡' },
  { name: 'Growatt', icon: '🌐' },
];

const ALL_PARTNERS = [...PARTNERS, ...PARTNERS, ...PARTNERS];

export default function TrustedBySection() {
  return (
    <section
      id="trusted-by"
      aria-label="Trusted by partners"
      style={{
        background: 'var(--syn-white)',
        paddingTop: '32px',
        paddingBottom: '32px',
      }}
    >
      <div className="syn-container">
        <ScrollReveal>
          {/* Card container matching the clean strip design in screenshot 1 */}
          <div
            style={{
              background: '#F6F8F7',
              borderRadius: '12px',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              padding: '28px 24px',
              textAlign: 'center',
              overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.03)',
            }}
          >
            {/* Header text matching screenshot 1 */}
            <p
              style={{
                fontFamily: 'monospace, var(--syn-font-body)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                letterSpacing: '0.05em',
                color: '#667085',
                marginBottom: '24px',
                textTransform: 'lowercase',
              }}
            >
              40+ partner have put their trust in us
            </p>

            {/* Smooth Marquee Track */}
            <div
              className="syn-marquee-wrapper"
              style={{
                position: 'relative',
                maskImage:
                  'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
              }}
            >
              <div
                className="syn-marquee-track"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '48px',
                  width: 'max-content',
                  animation: 'syn-marquee 30s linear infinite',
                }}
              >
                {ALL_PARTNERS.map((partner, i) => (
                  <div
                    key={`${partner.name}-${i}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontFamily: 'var(--syn-font-display)',
                      fontSize: '1.125rem',
                      fontWeight: 700,
                      color: '#344054',
                      whiteSpace: 'nowrap',
                      opacity: 0.8,
                      transition: 'opacity 0.2s',
                    }}
                  >
                    <span style={{ fontSize: '1rem', opacity: 0.7 }}>{partner.icon}</span>
                    <span>{partner.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
