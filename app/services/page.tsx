'use client';

import React, { useState } from 'react';
import { SERVICES, SERVICES_HERO_SLIDES } from '@/lib/data';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { PageHeroCarousel } from '@/components/shared/PageHeroCarousel';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Hair', 'Beard', 'Shave', 'Treatments', 'Packages'];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Atmospheric Background Hero Carousel */}
      <PageHeroCarousel slides={SERVICES_HERO_SLIDES}>
        {/* Interactive Category Filter Pills Embedded inside Carousel */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 backdrop-blur-md ${
                selectedCategory === cat
                  ? 'bg-brand-teal text-white shadow-lg border border-brand-teal'
                  : 'bg-black/50 text-neutral-300 hover:text-white hover:bg-black/70 border border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </PageHeroCarousel>

      {/* Services Grid with Subtle Entrance Animation */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => (
            <div
              key={service.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <ServiceCard service={service} variant="vertical" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
