'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delay?: 0 | 100 | 200 | 300 | 400 | 500 | 600;
  threshold?: number;
}

const directionClass = {
  up: 'syn-reveal',
  left: 'syn-reveal-left',
  right: 'syn-reveal-right',
};

const delayClass: Record<number, string> = {
  0: '',
  100: 'syn-delay-100',
  200: 'syn-delay-200',
  300: 'syn-delay-300',
  400: 'syn-delay-400',
  500: 'syn-delay-500',
  600: 'syn-delay-600',
};

export default function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  threshold = 0.15,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('syn-visible');
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const baseClass = directionClass[direction];
  const dClass = delayClass[delay] ?? '';

  return (
    <div ref={ref} className={`${baseClass} ${dClass} ${className}`}>
      {children}
    </div>
  );
}
