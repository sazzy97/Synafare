import SynafareNavbar from '@/components/synafare/SynafareNavbar';
import HeroSection from '@/components/synafare/HeroSection';
import TrustedBySection from '@/components/synafare/TrustedBySection';
import SolutionsSection from '@/components/synafare/SolutionsSection';
import HowItWorksSection from '@/components/synafare/HowItWorksSection';
import ImpactMetricsSection from '@/components/synafare/ImpactMetricsSection';
import WhySynafareSection from '@/components/synafare/WhySynafareSection';
import TestimonialsSection from '@/components/synafare/TestimonialsSection';
import BuildingBackboneSection from '@/components/synafare/BuildingBackboneSection';
import FAQSection from '@/components/synafare/FAQSection';
import FinalCTASection from '@/components/synafare/FinalCTASection';
import SynafareFooter from '@/components/synafare/SynafareFooter';
import ScrollToggle from '@/components/synafare/ScrollToggle';
import './synafare/synafare.css';

export default function HomePage() {
  return (
    <div className="synafare-page">
      <main>
        {/* ── Navigation ─────────────────────────────────────────────── */}
        <SynafareNavbar />

        {/* ── Section 1: Hero ────────────────────────────────────────── */}
        <HeroSection />

        {/* ── Section 2: Trusted By ──────────────────────────────────── */}
        <TrustedBySection />

        {/* ── Section 3: Solutions ───────────────────────────────────── */}
        <SolutionsSection />

        {/* ── Section 4: How It Works ────────────────────────────────── */}
        <HowItWorksSection />

        {/* ── Section 5: Impact Metrics ──────────────────────────────── */}
        <ImpactMetricsSection />

        {/* ── Section 6: Why Synafare ────────────────────────────────── */}
        <WhySynafareSection />

        {/* ── Section 7: Success Stories ─────────────────────────────── */}
        <TestimonialsSection />

        {/* ── Section 8: Building the Backbone ──────────────────────── */}
        <BuildingBackboneSection />

        {/* ── Section 9: FAQ ─────────────────────────────────────────── */}
        <FAQSection />

        {/* ── Section 10: Final CTA ──────────────────────────────────── */}
        <FinalCTASection />

        {/* ── Footer ─────────────────────────────────────────────────── */}
        <SynafareFooter />

        {/* ── Floating Scroll Arrow ──────────────────────────────────── */}
        <ScrollToggle />
      </main>
    </div>
  );
}
