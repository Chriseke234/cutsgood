import React from 'react';
import { BARBERS, BUSINESS_INFO } from '../../lib/data';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { BarberCard } from '../../components/ui/BarberCard';
import Link from 'next/link';
import { Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export const metadata = {
  title: `Master Barbers & Craftsmen | ${BUSINESS_INFO.name}`,
  description: 'Meet the team of licensed master craftsmen, scissor specialists, and beard architects at Atelier CutsGood.',
};

export default function BarbersPage() {
  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I would like to consult on which barber best matches my desired haircut style.",
  });

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            THE CRAFTSMEN
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Masters of the Blade & Scissor
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Every barber at Atelier CutsGood is an artisan with extensive international training. Select your craftsman or let our AI concierge recommend the ideal match.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/style-recommendation"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-teal text-white hover:bg-brand-teal-hover text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Match Me with a Barber</span>
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Ask via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Barbers Grid */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BARBERS.map((barber) => (
            <BarberCard key={barber.id} barber={barber} />
          ))}
        </div>
      </section>
    </div>
  );
}
