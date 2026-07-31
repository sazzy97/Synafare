'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollReveal from '@/components/synafare/ScrollReveal';

const METRICS = [
  {
    id: 'businesses-funded',
    value: 1200,
    suffix: '+',
    prefix: '',
    label: 'Businesses Funded',
    description: 'Solar installers financed across Africa',
    icon: '🏢',
  },
  {
    id: 'products-financed',
    value: 45000,
    suffix: '+',
    prefix: '',
    label: 'Solar Products Financed',
    description: 'Panels, inverters & batteries deployed',
    icon: '☀️',
  },
  {
    id: 'countries-served',
    value: 12,
    suffix: '',
    prefix: '',
    label: 'Countries Served',
    description: 'Active solar markets across the continent',
    icon: '🌍',
  },
  {
    id: 'financing-volume',
    value: 8.5,
    suffix: 'B+',
    prefix: '₦',
    label: 'Financing Volume',
    description: 'In solar equipment financed to date',
    icon: '💰',
    isDecimal: true,
  },
];

function CountUp({
  target,
  prefix = '',
  suffix = '',
  isDecimal = false,
  trigger,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  isDecimal?: boolean;
  trigger: boolean;
}) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) return;
    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, target]);

  const display = isDecimal
    ? count.toFixed(1)
    : Math.floor(count).toLocaleString();

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function ImpactMetricsSection() {
  const [triggered, setTriggered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact-metrics"
      ref={sectionRef}
      className="syn-metrics-section syn-section"
      aria-labelledby="metrics-heading"
    >
      <div className="syn-container" style={{ position: 'relative' }}>
        {/* Header */}
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p
              style={{
                fontSize: '0.8125rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--syn-yellow)',
                marginBottom: '16px',
              }}
            >
              Platform Impact
            </p>
            <h2
              id="metrics-heading"
              style={{
                fontFamily: 'var(--syn-font-display)',
                fontSize: 'clamp(1.875rem, 4vw, 2.875rem)',
                fontWeight: 700,
                color: 'var(--syn-white)',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                maxWidth: '600px',
                margin: '0 auto',
              }}
            >
              Building the Backbone of Africa&apos;s Solar Future
            </h2>
            <p
              style={{
                marginTop: '16px',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '1rem',
                lineHeight: 1.65,
                maxWidth: '500px',
                margin: '16px auto 0',
              }}
            >
              Numbers that reflect the real impact Synafare is making for solar
              businesses across the continent.
            </p>
          </div>
        </ScrollReveal>

        {/* Metric cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '20px',
          }}
          role="list"
          aria-label="Platform statistics"
        >
          {METRICS.map((m, i) => (
            <ScrollReveal
              key={m.id}
              delay={(i * 100) as 0 | 100 | 200 | 300 | 400 | 500 | 600}
            >
              <div className="syn-metric-card" role="listitem">
                <div
                  style={{
                    fontSize: '2rem',
                    marginBottom: '12px',
                    lineHeight: 1,
                  }}
                  aria-hidden="true"
                >
                  {m.icon}
                </div>
                <div
                  className="syn-metric-value"
                  aria-label={`${m.prefix}${m.value}${m.suffix} ${m.label}`}
                >
                  <CountUp
                    target={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    isDecimal={m.isDecimal}
                    trigger={triggered}
                  />
                </div>
                <p className="syn-metric-label">{m.label}</p>
                <p
                  style={{
                    marginTop: '6px',
                    fontSize: '0.8125rem',
                    color: 'rgba(255,255,255,0.4)',
                    lineHeight: 1.4,
                  }}
                >
                  {m.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Quote callout */}
        <ScrollReveal delay={400}>
          <div
            style={{
              marginTop: '64px',
              padding: '36px 40px',
              borderRadius: '14px',
              background: 'rgba(233,184,78,0.06)',
              border: '1px solid rgba(233,184,78,0.15)',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--syn-font-display)',
                fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
                fontWeight: 600,
                color: 'var(--syn-white)',
                lineHeight: 1.5,
                maxWidth: '680px',
                margin: '0 auto',
              }}
            >
              &ldquo;Synafare exists to make solar trade{' '}
              <span style={{ color: 'var(--syn-yellow)' }}>predictable</span>,{' '}
              <span style={{ color: 'var(--syn-yellow)' }}>transparent</span>, and{' '}
              <span style={{ color: 'var(--syn-yellow)' }}>financially accessible</span>.&rdquo;
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
