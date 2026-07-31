import ScrollReveal from '@/components/synafare/ScrollReveal';

const PHOTOS = [
  {
    src: 'https://synafare.com/images/building-1.png',
    alt: 'Solar installer working on electrical panel',
  },
  {
    src: 'https://synafare.com/images/building-2.png',
    alt: 'Solar technician installing panels on rooftop',
  },
  {
    src: 'https://synafare.com/images/building-3.png',
    alt: 'Solar contractor measuring and fitting panels',
  },
  {
    src: 'https://synafare.com/images/building-4.png',
    alt: 'Solar worker installing inverter unit outdoors',
  },
];

export default function BuildingBackboneSection() {
  return (
    <section
      id="building-backbone"
      aria-labelledby="backbone-heading"
      className="syn-section"
      style={{ background: 'var(--syn-white)', paddingTop: '0' }}
    >
      <div className="syn-container">
        <ScrollReveal>
          {/* Outer grid: 2 rows × (text + 2 photos) layout */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: 'auto auto',
              gap: '12px',
              borderRadius: '20px',
              overflow: 'hidden',
            }}
          >
            {/* ── Row 1, Left: Text panel ──────────────────────────────── */}
            <div
              style={{
                background: '#EDF7EE',
                padding: 'clamp(32px, 5vw, 56px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <h2
                id="backbone-heading"
                style={{
                  fontFamily: 'var(--syn-font-display)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  fontWeight: 700,
                  color: 'var(--syn-green-3)',
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                  marginBottom: '20px',
                }}
              >
                Building the Backbone of Africa&apos;s Solar Future
              </h2>
              <p
                style={{
                  fontFamily: 'var(--syn-font-body)',
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--syn-black)',
                  maxWidth: '360px',
                }}
              >
                By unifying installers, distributors, and manufacturers in one operating
                system, we eliminate the friction that slows projects down and strengthen
                the infrastructure behind Africa&apos;s solar growth.
              </p>
            </div>

            {/* ── Row 1, Right: 2 photos side-by-side ─────────────────── */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              {PHOTOS.slice(0, 2).map((photo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    aspectRatio: '4/3',
                    display: 'block',
                    minHeight: '220px',
                  }}
                />
              ))}
            </div>

            {/* ── Row 2, Left: 2 photos side-by-side ──────────────────── */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              {PHOTOS.slice(2, 4).map((photo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    aspectRatio: '4/3',
                    display: 'block',
                    minHeight: '220px',
                  }}
                />
              ))}
            </div>

            {/* ── Row 2, Right: Quote panel ────────────────────────────── */}
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: '220px',
              }}
            >
              {/* Background photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://synafare.com/images/building-underlay.png"
                alt=""
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              {/* Dark green tinted overlay */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0, 60, 30, 0.72)',
                }}
              />
              {/* Quote text */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  padding: 'clamp(24px, 4vw, 40px)',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <blockquote
                  style={{
                    fontFamily: 'var(--syn-font-display)',
                    fontSize: 'clamp(1.125rem, 2.2vw, 1.5rem)',
                    fontWeight: 600,
                    color: 'var(--syn-white)',
                    lineHeight: 1.45,
                    fontStyle: 'normal',
                    margin: 0,
                  }}
                >
                  Synafare exists to make solar trade{' '}
                  <span style={{ color: 'var(--syn-yellow)' }}>predictable</span>,{' '}
                  <span style={{ color: 'var(--syn-yellow)' }}>transparent</span>, and{' '}
                  <span style={{ color: 'var(--syn-yellow)' }}>financially accessible</span>.
                </blockquote>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Mobile fallback — stacked layout */}
        <style>{`
          @media (max-width: 640px) {
            #building-backbone .syn-container > div > div {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
