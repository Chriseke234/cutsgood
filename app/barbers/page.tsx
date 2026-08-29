import React from 'react';
import { BARBERS, BARBERS_HERO_SLIDES } from '@/lib/data';
import { BarberCard } from '@/components/ui/BarberCard';
import { PageHeroCarousel } from '@/components/shared/PageHeroCarousel';

export const metadata = {
  title: 'Master Barbers | Atelier CutsGood',
  description: 'Meet the master craftsmen and licensed barbers of Atelier CutsGood. Decades of combined mastery across bespoke scissorcraft and traditional hot straight-razor shaving.',
};

export default function BarbersPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Atmospheric Background Hero Carousel */}
      <PageHeroCarousel slides={BARBERS_HERO_SLIDES} />

      {/* Barbers Grid */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BARBERS.map((barber, idx) => (
            <div
              key={barber.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <BarberCard barber={barber} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
