'use client';

import React, { useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '../../lib/data';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ServiceCard } from '../../components/ui/ServiceCard';
import { MessageCircle, Calendar } from 'lucide-react';
import Link from 'next/link';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Hair', 'Beard', 'Shave', 'Treatments', 'Packages'];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: `Hi Atelier CutsGood, I have questions about your service menu and available appointment slots.`,
  });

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
            Every service is tailored to your hair structure, growth patterns, and personal aesthetic. Includes complimentary beverage and apothecary finishing.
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

        {/* Custom Package / WhatsApp Inquiries Ribbon */}
        <div className="mt-16 p-8 bg-white border border-brand-border flex flex-col md:flex-row items-center justify-between gap-6 shadow-card">
          <div>
            <h3 className="font-serif text-2xl font-medium text-brand-dark">
              Looking for a custom wedding party or corporate package?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
              We offer private studio buyouts with catered single-malt tastings and bespoke group rituals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire on WhatsApp</span>
            </a>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
