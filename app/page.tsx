import React from 'react';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { ServicesSection } from '../components/home/ServicesSection';
import { AboutSection } from '../components/home/AboutSection';
import { AIFeaturesSection } from '../components/home/AIFeaturesSection';
import { StyleConsultationTeaser } from '../components/home/StyleConsultationTeaser';
import { BarbersSection } from '../components/home/BarbersSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { TestimonialCarousel } from '../components/home/TestimonialCarousel';
import { LookbookGrid } from '../components/home/LookbookGrid';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. Full-Width Background Image Hero Carousel */}
      <HeroCarousel />

      {/* 2. Services Section Inspired by Reference Design */}
      <ServicesSection />

      {/* 3. Editorial 2-Column About Section with Trust Points */}
      <AboutSection />

      {/* 4. Dark Premium Features Section */}
      <AIFeaturesSection />

      {/* 5. Style Consultation Interactive Teaser */}
      <StyleConsultationTeaser />

      {/* 6. Master Barbers Team Section */}
      <BarbersSection />

      {/* 7. Why Choose Us (Precision, Experience, Personalized, Convenience) */}
      <WhyChooseUs />

      {/* 8. Client Testimonials Carousel */}
      <TestimonialCarousel />

      {/* 9. Studio Lookbook / Instagram Gallery */}
      <LookbookGrid />
    </div>
  );
}
