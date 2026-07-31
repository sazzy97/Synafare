'use client';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="syn-hero"
      aria-label="Synafare — Solar Trade Infrastructure for Africa"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
        paddingBottom: '80px',
      }}
    >
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://synafare.com/images/modern-photorealistic-lamp-design.png"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />

      {/* Dark vignette & ambient overlay for high-contrast text */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.8) 100%), rgba(0, 17, 10, 0.35)',
        }}
      />

      {/* Content Container */}
      <div
        className="syn-container"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '860px',
          margin: '0 auto',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--syn-font-display)',
            fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            marginBottom: '24px',
            animation: 'syn-fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
          }}
        >
          The <span style={{ color: '#FEBE04' }}>Backbone</span> For<br />
          Solar Trade Across Africa
        </h1>

        <p
          style={{
            fontFamily: 'var(--syn-font-body)',
            fontSize: 'clamp(0.95rem, 1.8vw, 1.125rem)',
            lineHeight: 1.65,
            color: 'rgba(255, 255, 255, 0.85)',
            maxWidth: '680px',
            margin: '0 auto 36px',
            fontWeight: 400,
            animation: 'syn-fade-up 0.7s 0.15s cubic-bezier(0.16,1,0.3,1) both',
          }}
        >
          Synafare gives solar businesses the structure, visibility and
          operational control they need to scale. From sourcing to fulfillment,
          financing, and client relationship management all in one connected
          ecosystem.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            animation: 'syn-fade-up 0.7s 0.3s cubic-bezier(0.16,1,0.3,1) both',
          }}
        >
          <a
            id="hero-explore-marketplace-btn"
            href="https://marketplace.synafare.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: '#FEBE04',
              color: '#000000',
              fontWeight: 700,
              fontSize: '0.9375rem',
              padding: '12px 28px',
              borderRadius: '8px',
              textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s, background-color 0.2s',
              display: 'inline-flex',
              alignItems: 'center',
              boxShadow: '0 4px 16px rgba(254, 190, 4, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.backgroundColor = '#E5AA00';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = '#FEBE04';
            }}
          >
            Explore Marketplace
          </a>

          <a
            id="hero-request-demo-btn"
            href="https://wa.me/2347077688113"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: 'transparent',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: '0.9375rem',
              padding: '12px 28px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.7)',
              textDecoration: 'none',
              transition: 'background-color 0.2s, color 0.2s, border-color 0.2s',
              display: 'inline-flex',
              alignItems: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
              e.currentTarget.style.borderColor = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.7)';
            }}
          >
            Request a Demo
          </a>
        </div>
      </div>
    </section>
  );
}
