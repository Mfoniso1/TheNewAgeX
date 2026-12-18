import React, { useState } from 'react';
import {
  AgeGroupId,
  PRICING_PLANS,
  PricingPlan,
  PromoCodeRule,
  TrackId,
} from '@/src/config/academy';
import { HeroSection } from '@/src/components/academy/HeroSection';
import { ExploreTracksSection } from '@/src/components/academy/ExploreTracksSection';
import { HowItWorksSection } from '@/src/components/academy/HowItWorksSection';
import { PricingSection } from '@/src/components/academy/PricingSection';
import { SocialProofSection } from '@/src/components/academy/SocialProofSection';
import { FaqSection } from '@/src/components/academy/FaqSection';
import { EnrollmentDrawer } from '@/src/components/academy/EnrollmentDrawer';
import { WaitlistModal } from '@/src/components/academy/WaitlistModal';
import { FloatingWhatsAppButton } from '@/src/components/academy/FloatingWhatsAppButton';
import { MobileStickyBar } from '@/src/components/academy/MobileStickyBar';

export const Home = () => {
  // Interactive Age Tier state
  const [selectedAge, setSelectedAge] = useState<AgeGroupId>('10-13');

  // Interactive Pricing & Promo state (starts at 1 Month for mobile carousel glide -> 3, 4, 6, 12 Mo)
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(PRICING_PLANS[0]);
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeRule | null>(null);

  // Enrollment Drawer & Waitlist Modal state
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [waitlistTrack, setWaitlistTrack] = useState<TrackId | null>(null);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChoosePlanForAge = (age: AgeGroupId) => {
    setSelectedAge(age);
    scrollToSection('#pricing');
  };

  const handleOpenWaitlist = (trackId: TrackId, age?: AgeGroupId) => {
    if (age) setSelectedAge(age);
    setWaitlistTrack(trackId);
  };

  return (
    <div className="bg-nax-surface pb-16 md:pb-0">
      {/* 1. Calm, High-Trust Hero + Interactive Young App Builders Workspace Preview */}
      <HeroSection onChoosePlan={() => scrollToSection('#pricing')} />

      {/* 2. Unified Interactive Age Explorer (YAB) + Compact Coming-Next Waitlist Strip */}
      <ExploreTracksSection
        selectedAge={selectedAge}
        onSelectAge={setSelectedAge}
        onChoosePlanForAge={handleChoosePlanForAge}
        onOpenWaitlist={handleOpenWaitlist}
      />

      {/* 3. Typical Week Rhythm (Fri / Sat / Mon-Thu) + Built for Nigerian Homes */}
      <HowItWorksSection />

      {/* 4. Instant Mobile Auto-Carousel & Desktop Pricing Calculator */}
      <PricingSection
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onEnrollSelected={() => setIsEnrollmentOpen(true)}
        isEnrollmentOpen={isEnrollmentOpen}
      />

      {/* 5. CMS-Driven Social Proof (Projects, Testimonials, Instructors) */}
      <SocialProofSection />

      {/* 6. Parent Trust & FAQ */}
      <FaqSection />

      {/* Desktop Floating WhatsApp Button */}
      <FloatingWhatsAppButton />

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileStickyBar
        selectedPlan={selectedPlan}
        appliedPromo={appliedPromo}
        onEnroll={() => setIsEnrollmentOpen(true)}
      />

      {/* Parent Enrollment Drawer */}
      <EnrollmentDrawer
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
        appliedPromo={appliedPromo}
        defaultAgeGroup={selectedAge}
      />

      {/* Coming-Soon Track Waitlist Modal */}
      <WaitlistModal
        isOpen={waitlistTrack !== null}
        trackId={waitlistTrack || 'animation'}
        defaultAgeGroup={selectedAge}
        onClose={() => setWaitlistTrack(null)}
      />
    </div>
  );
};
