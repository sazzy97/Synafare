import ScrollReveal from '@/components/synafare/ScrollReveal';

const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Before Synafare, sourcing was a gamble. Now I buy with confidence and manage clients from the same platform. It completely changed how I run my business.',
    name: 'Chinedu O.',
    role: 'Solar Installer',
    location: 'Lagos, Nigeria',
    initials: 'CO',
    metric: '3× faster procurement',
    featured: true,
  },
  {
    id: 't2',
    quote:
      'Listing on Synafare boosted our monthly sales by 25% in the first quarter and connected us directly to a network of verified installers we couldn\'t reach before.',
    name: 'Adeyemi B.',
    role: 'Distributor',
    location: 'Abuja, Nigeria',
    initials: 'AB',
    metric: '+25% monthly sales',
    featured: false,
  },
  {
    id: 't3',
    quote:
      'BNPL helped me scale from 3 to 7 installations a month. No more cash-flow delays holding back my projects. My revenue has nearly doubled in six months.',
    name: 'Sarah K.',
    role: 'Solar Installer',
    location: 'Nairobi, Kenya',
    initials: 'SK',
    metric: '3 → 7 installs/month',
    featured: false,
  },
  {
    id: 't4',
    quote:
      'The financing option is a lifesaver. It keeps my business running smoothly even during slow inflow months. I no longer have to turn down projects because of cash constraints.',
    name: 'Jane A.',
    role: 'Solar Installer',
    location: 'Lagos, Nigeria',
    initials: 'JA',
    metric: 'Zero project turndowns',
    featured: false,
  },
  {
    id: 't5',
    quote:
      'The transparency in pricing is what won me over. I can see exactly what I\'m paying, compare three or four suppliers instantly, and make decisions in minutes rather than days.',
    name: 'Emeka N.',
    role: 'Solar Contractor',
    location: 'Port Harcourt, Nigeria',
    initials: 'EN',
    metric: 'Real-time price comparison',
    featured: false,
  },
  {
    id: 't6',
    quote:
      'As a manufacturer, connecting directly with Africa\'s installer ecosystem through Synafare has let us grow our footprint without setting up local offices everywhere.',
    name: 'Li Wei',
    role: 'Regional Sales Director',
    location: 'Lagos (China-based Mfr)',
    initials: 'LW',
    metric: 'Pan-African reach from day 1',
    featured: false,
  },
];

function StarRating() {
  return (
    <div className="syn-stars" aria-label="5-star rating">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="var(--syn-yellow)"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="success-stories"
      aria-labelledby="testimonials-heading"
      className="syn-section"
      style={{ background: 'var(--syn-white)' }}
    >
      <div className="syn-container">
        {/* Header */}
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p className="syn-section-tag">Success Stories</p>
            <h2
              id="testimonials-heading"
              className="syn-heading-xl"
              style={{ color: 'var(--syn-black)', maxWidth: '600px', margin: '0 auto' }}
            >
              Stories from Partners on the Field
            </h2>
            <p
              className="syn-body"
              style={{ marginTop: '16px', maxWidth: '480px', margin: '16px auto 0' }}
            >
              Real results from real solar businesses using Synafare across Africa.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured testimonial */}
        <ScrollReveal>
          <div
            style={{
              marginBottom: '32px',
              padding: '40px',
              borderRadius: '20px',
              background: 'var(--syn-green-2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative quote mark */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-10px',
                left: '24px',
                fontFamily: 'Georgia, serif',
                fontSize: '8rem',
                color: 'rgba(233,184,78,0.15)',
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              &ldquo;
            </div>

            <div style={{ position: 'relative' }}>
              <StarRating />
              <blockquote
                style={{
                  fontFamily: 'var(--syn-font-display)',
                  fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
                  fontWeight: 600,
                  color: 'var(--syn-white)',
                  lineHeight: 1.5,
                  margin: '16px 0 28px',
                  fontStyle: 'normal',
                }}
              >
                &ldquo;{TESTIMONIALS[0].quote}&rdquo;
              </blockquote>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  className="syn-testimonial-avatar"
                  style={{
                    background: 'rgba(233,184,78,0.2)',
                    color: 'var(--syn-yellow)',
                    fontSize: '1rem',
                    width: '48px',
                    height: '48px',
                  }}
                  aria-hidden="true"
                >
                  {TESTIMONIALS[0].initials}
                </div>
                <div>
                  <p
                    style={{
                      fontWeight: 700,
                      color: 'var(--syn-yellow)',
                      fontFamily: 'var(--syn-font-display)',
                      marginBottom: '2px',
                    }}
                  >
                    {TESTIMONIALS[0].name}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)' }}>
                    {TESTIMONIALS[0].role} · {TESTIMONIALS[0].location}
                  </p>
                </div>
                <span
                  className="syn-badge syn-badge-amber"
                  style={{ marginLeft: 'auto', display: 'none' }}
                >
                  {TESTIMONIALS[0].metric}
                </span>
              </div>

              {/* Metric highlight */}
              <div
                style={{
                  marginTop: '24px',
                  padding: '14px 20px',
                  borderRadius: '10px',
                  background: 'rgba(233,184,78,0.12)',
                  border: '1px solid rgba(233,184,78,0.2)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span style={{ fontSize: '1.25rem' }} aria-hidden="true">⚡</span>
                <span
                  style={{
                    fontWeight: 700,
                    color: 'var(--syn-yellow)',
                    fontSize: '0.9375rem',
                    fontFamily: 'var(--syn-font-display)',
                  }}
                >
                  {TESTIMONIALS[0].metric}
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid of remaining testimonials */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '20px',
          }}
        >
          {TESTIMONIALS.slice(1).map((t, i) => (
            <ScrollReveal
              key={t.id}
              delay={(i * 100) as 0 | 100 | 200 | 300 | 400 | 500 | 600}
            >
              <figure className="syn-testimonial-card">
                <StarRating />
                <blockquote className="syn-quote-text" style={{ fontStyle: 'normal' }}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Metric pill */}
                <div
                  style={{
                    marginBottom: '16px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    background: 'var(--syn-green-light)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: 'var(--syn-green-2)',
                  }}
                >
                  <span aria-hidden="true">✦</span>
                  {t.metric}
                </div>

                <figcaption
                  style={{
                    borderTop: '1px solid var(--syn-gray-border)',
                    paddingTop: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div
                    className="syn-testimonial-avatar"
                    aria-hidden="true"
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p
                      style={{
                        fontWeight: 700,
                        color: 'var(--syn-green-2)',
                        fontSize: '0.9375rem',
                        fontFamily: 'var(--syn-font-display)',
                        marginBottom: '2px',
                      }}
                    >
                      {t.name}
                    </p>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--syn-black-sub)' }}>
                      {t.role} · {t.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
