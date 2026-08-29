import React from 'react';
import { MessageCircle, ArrowRight, Clock, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../../lib/data';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export function WhatsAppBanner() {
  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I was browsing your website and would like to check appointment availability and speak with a barber.",
  });

  return (
    <section className="py-14 sm:py-16 bg-brand-dark text-white relative border-b border-white/10 overflow-hidden">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#19221E] border border-brand-teal/30 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-teal/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-brand-gold text-[10px] uppercase font-semibold tracking-widest">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>DIRECT CONCIERGE ACCESS</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-white leading-tight">
              Prefer to book or ask questions via WhatsApp?
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              Connect directly with our studio concierge. Ask about custom styling, check instant same-day chair openings, or get tailored product advice in seconds.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-bold tracking-[0.2em] uppercase transition-all duration-200 shadow-lg hover:shadow-[#25D366]/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>CHAT ON WHATSAPP NOW</span>
            </a>

            <a
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-[0.2em] uppercase border border-white/20 transition-all duration-200"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK ONLINE PORTAL</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
