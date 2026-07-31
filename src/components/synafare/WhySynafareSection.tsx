import ScrollReveal from '@/components/synafare/ScrollReveal';

const FEATURES = [
  {
    id: 'e2e-infrastructure',
    icon: 'https://synafare.com/icons/business-infrastructure.svg',
    title: 'End-to-End Business Infrastructure',
    description:
      'Synafare unifies sourcing, operations, fulfillment, payments, and financing to help solar businesses scale smoothly.',
  },
  {
    id: 'transparent-pricing',
    icon: 'https://synafare.com/icons/transparent-pricing.svg',
    title: 'Transparent Pricing',
    description:
      'See real-time prices from multiple suppliers, compare instantly, and buy with confidence. No hidden fees. No middleman markups.',
  },
  {
    id: 'direct-source',
    icon: 'https://synafare.com/icons/direct-source.svg',
    title: 'Direct-to-Source Supply',
    description:
      'Buy directly from verified manufacturers and distributors with less downtime, better warranties, and reliable stock.',
  },
  {
    id: 'bnpl-credit',
    icon: 'https://synafare.com/icons/bnpl-credit.svg',
    title: 'BNPL Credit Built for Solar',
    description:
      'Flexible financing built for projects. Bridge gaps, secure equipment fast, and maintain smooth installations.',
  },
  {
    id: 'verified-vendors',
    icon: 'https://synafare.com/icons/verified-vendors.svg',
    title: 'Verified Vendors Only',
    description:
      'Every manufacturer and distributor is vetted for reliability, quality, and warranty strength. Synafare protects your reputation.',
  },
  {
    id: 'all-tools',
    icon: 'https://synafare.com/icons/all-tools.svg',
    title: 'All Your Tools in One Platform',
    description:
      'Marketplace + fulfillment + CRM + invoicing + financing unified into a single operating system that accelerates growth.',
  },
];

export default function WhySynafareSection() {
  return (
    <section
      id="why-synafare"
      aria-labelledby="why-synafare-heading"
      className="syn-section"
      style={{ background: 'var(--syn-white)' }}
    >
      <div className="syn-container">
        {/* Section header */}
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p className="syn-section-tag-green">Why Us</p>
            <h2
              id="why-synafare-heading"
              className="syn-heading-xl"
              style={{ color: 'var(--syn-black)' }}
            >
              Why Synafare Is Different
            </h2>
          </div>
        </ScrollReveal>

        {/* Card container */}
        <ScrollReveal delay={100}>
          <div
            style={{
              background: 'var(--syn-white)',
              borderRadius: '20px',
              padding: '48px 40px 56px',
              boxShadow: '0 4px 48px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '48px 32px',
              }}
            >
              {FEATURES.map((feat, i) => (
                <ScrollReveal
                  key={feat.id}
                  delay={(Math.min(i * 100, 500)) as 0 | 100 | 200 | 300 | 400 | 500 | 600}
                >
                  <article>
                    {/* Icon */}
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        marginBottom: '18px',
                        position: 'relative',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={feat.icon}
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                        style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                      />
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: 'var(--syn-font-body)',
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: 'var(--syn-green-2)',
                        marginBottom: '10px',
                        lineHeight: 1.35,
                      }}
                    >
                      {feat.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontFamily: 'var(--syn-font-body)',
                        fontSize: '0.9375rem',
                        lineHeight: 1.7,
                        color: 'var(--syn-black)',
                      }}
                    >
                      {feat.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
