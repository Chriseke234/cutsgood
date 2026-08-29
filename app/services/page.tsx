'use client';

import React, { useState } from 'react';
import { SERVICES } from '@/lib/data';
import { ServiceCard } from '@/components/ui/ServiceCard';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Hair', 'Beard', 'Shave', 'Treatments', 'Packages'];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header Banner */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            THE SERVICE MENU
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Signature Grooming Rituals
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Every service is tailored to your hair structure, growth patterns, and personal aesthetic. Includes complimentary beverage and bespoke apothecary finishing.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-brand-dark text-white shadow-sm'
                    : 'bg-brand-bg text-neutral-600 hover:text-brand-dark border border-brand-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} variant="vertical" />
          ))}
        </div>
      </section>
    </div>
  );
}
