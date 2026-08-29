import React from 'react';
import Link from 'next/link';
import { ArrowRight, Scissors } from 'lucide-react';
import { SERVICES } from '../../lib/data';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from '../ui/ServiceCard';

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-brand-bg relative border-b border-brand-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching reference */}
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="OUR SERVICES"
          description="Precision grooming designed around your style. Each treatment is tailored with master scissor discipline, hot steam towels, and custom apothecary finishes."
          align="center"
        />

        {/* Services Grid: 6 cards in a 3-column desktop layout */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} variant="horizontal" />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200 shadow-sm"
          >
            <span>VIEW ALL SERVICES & PRICING</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
