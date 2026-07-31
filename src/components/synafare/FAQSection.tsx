'use client';

import { useState } from 'react';
import ScrollReveal from '@/components/synafare/ScrollReveal';

const FAQS = [
  {
    id: 'faq-1',
    q: 'What is Synafare and who is it for?',
    a: 'Synafare is a solar trade infrastructure platform connecting solar installers, distributors, and manufacturers across Africa. It provides tools for sourcing equipment, accessing BNPL financing, managing inventory, and tracking fulfilment — all in one connected ecosystem. It\'s built for businesses that install, distribute, or sell solar products.',
  },
  {
    id: 'faq-2',
    q: 'How does the BNPL (Buy Now, Pay Later) financing work?',
    a: 'Synafare\'s BNPL lets solar installers purchase equipment today and repay over time — structured around project timelines rather than fixed monthly cycles. You apply, get a credit limit assessment, and once approved, use your credit line to buy from verified marketplace suppliers. Repayments are designed to align with when you receive payment from your clients.',
  },
  {
    id: 'faq-3',
    q: 'What are the eligibility requirements to apply for financing?',
    a: 'Requirements vary by financing tier, but in general we look for: a registered solar business with at least 6 months of operating history, evidence of completed projects or purchase history, a valid business ID, and basic cash flow documentation. We assess your business health holistically — not just credit scores.',
  },
  {
    id: 'faq-4',
    q: 'How long does approval take?',
    a: 'Most applications receive a decision within 24–48 business hours after all required documents are submitted. We aim to give you clarity quickly so you can plan your projects without delays.',
  },
  {
    id: 'faq-5',
    q: 'How do I list my products on the Synafare Marketplace?',
    a: 'If you are a verified distributor or manufacturer, you can register for a supplier account at marketplace.synafare.com, complete the vendor verification process (which includes a quality and warranty check), and then list your products with pricing, stock levels, and warranty terms. Our team will guide you through onboarding.',
  },
  {
    id: 'faq-6',
    q: 'Are the vendors on the marketplace verified?',
    a: 'Yes. Every manufacturer and distributor on Synafare undergoes a vetting process for reliability, product quality, and warranty commitments. We only list vendors that meet our standards so that installers can buy with confidence.',
  },
  {
    id: 'faq-7',
    q: 'Which countries does Synafare operate in?',
    a: 'Synafare currently operates across 12 African markets including Nigeria, Kenya, Ghana, South Africa, Uganda, Rwanda, Tanzania, Senegal, Côte d\'Ivoire, Ethiopia, Zambia, and Egypt. We are continuously expanding to new markets.',
  },
  {
    id: 'faq-8',
    q: 'What products can I buy on the marketplace?',
    a: 'The Synafare Marketplace carries a full range of solar products including solar panels (monocrystalline and polycrystalline), inverters (hybrid, off-grid, on-grid), battery storage systems (lithium-ion and lead-acid), charge controllers, mounting systems, cables, and accessories. All products come with transparent warranty documentation.',
  },
  {
    id: 'faq-9',
    q: 'How is pricing determined on the marketplace?',
    a: 'Prices are set by verified suppliers and updated in real time. You can compare pricing from multiple suppliers for the same product. Synafare charges no hidden markups — what you see is what you pay. Our goal is to bring full price transparency to the African solar supply chain.',
  },
  {
    id: 'faq-10',
    q: 'What happens if I have a dispute with a supplier or quality issue?',
    a: 'Synafare operates as a managed ecosystem — we track all orders and fulfilment. If a product does not match its listed specs or warranty terms, you can raise a dispute through the platform and our team will mediate. Verified supplier warranties are enforceable through the platform.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpen((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="syn-section"
      style={{ background: 'var(--syn-green-bg)' }}
    >
      <div className="syn-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Left — header */}
          <ScrollReveal>
            <div style={{ maxWidth: '560px' }}>
              <p className="syn-section-tag">FAQ</p>
              <h2
                id="faq-heading"
                className="syn-heading-xl"
                style={{ color: 'var(--syn-black)', marginBottom: '16px' }}
              >
                Frequently Asked Questions
              </h2>
              <p className="syn-body">
                Everything you need to know about Synafare — financing, the
                marketplace, vendor verification, and how to get started.
              </p>
              <div style={{ marginTop: '32px' }}>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--syn-black-sub)',
                    marginBottom: '16px',
                  }}
                >
                  Still have questions?
                </p>
                <a
                  id="faq-contact-btn"
                  href="https://synafare.com/contact-us"
                  className="syn-btn-outline-green"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex' }}
                >
                  Contact our team
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: '6px' }}>
                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Accordion */}
          <ScrollReveal delay={100}>
            <div
              role="list"
              aria-label="Frequently asked questions"
              style={{
                background: 'var(--syn-white)',
                borderRadius: '16px',
                padding: '8px 28px',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              {FAQS.map((faq) => {
                const isOpen = open === faq.id;
                return (
                  <div key={faq.id} className="syn-faq-item" role="listitem">
                    <button
                      id={`${faq.id}-trigger`}
                      className="syn-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-body`}
                      onClick={() => toggle(faq.id)}
                    >
                      <span style={{ flex: 1 }}>{faq.q}</span>
                      <span
                        className={`syn-faq-icon${isOpen ? ' open' : ''}`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    <div
                      id={`${faq.id}-body`}
                      className={`syn-faq-body${isOpen ? ' open' : ''}`}
                      role="region"
                      aria-labelledby={`${faq.id}-trigger`}
                    >
                      <p className="syn-faq-answer">{faq.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
