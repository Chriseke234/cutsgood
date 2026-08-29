import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';
import { BARBERS } from '../../lib/data';
import { SectionHeading } from '../ui/SectionHeading';
import { BarberCard } from '../ui/BarberCard';

export function BarbersSection() {
  return (
    <section className="py-20 lg:py-32 bg-white relative border-b border-brand-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR CRAFTSMEN"
          title="MEET THE BARBERS"
          description="Every member of our team is a licensed master of scissor and straight razor craft, trained in classic disciplines and contemporary editorial styling."
          align="center"
        />

        {/* Barbers Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {BARBERS.map((barber) => (
            <BarberCard key={barber.id} barber={barber} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/barbers"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200"
          >
            <span>VIEW COMPLETE BARBER PROFILES & SCHEDULES</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
