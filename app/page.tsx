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
import { WhatsAppBanner } from '../components/home/WhatsAppBanner';
import Link from 'next/link';
import { ArrowRight, Calendar, Sparkles, MessageCircle } from 'lucide-react';
import { generateWhatsAppInquiryUrl } from '../lib/whatsapp';

export default function HomePage() {
  const quickWhatsApp = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I'm ready to schedule a grooming appointment.",
  });

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. Full-Width Background Image Hero Carousel */}
      <HeroCarousel />

      {/* 2. Services Section Inspired by Reference Design */}
      <ServicesSection />

      {/* 3. Editorial 2-Column About Section with Trust Points */}
      <AboutSection />

      {/* 4. Dark Premium AI-Assisted Experience Section */}
      <AIFeaturesSection />

      {/* 5. AI Style Consultation Interactive Teaser */}
      <StyleConsultationTeaser />

      {/* 6. Master Barbers Team Section */}
      <BarbersSection />

      {/* 7. Why Choose Us (Precision, Experience, Personalized, Convenience) */}
      <WhyChooseUs />

      {/* 8. Client Testimonials Carousel */}
      <TestimonialCarousel />

      {/* 9. Standalone Booking CTA Ribbon */}
      <section className="py-16 bg-brand-dark text-white relative border-b border-white/10 overflow-hidden">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-gold mb-3 block">
            RESERVE YOUR CHAIR
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white max-w-2xl mx-auto leading-tight">
            Elevate your everyday presence.
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-300 font-light max-w-lg mx-auto leading-relaxed">
            Choose your signature ritual, select your preferred craftsman, and schedule in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-teal text-white hover:bg-brand-teal-hover text-xs font-bold tracking-[0.2em] uppercase transition-all duration-200 shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK AN APPOINTMENT NOW</span>
            </Link>

            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-[0.2em] uppercase border border-white/20 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>BOOK VIA WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10. Studio Lookbook / Instagram Gallery */}
      <LookbookGrid />

      {/* 11. WhatsApp Quick Action Banner */}
      <WhatsAppBanner />
    </div>
  );
}
