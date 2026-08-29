'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, MessageCircle, Sparkles, Scissors } from 'lucide-react';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export function MobileBottomBar() {
  const pathname = usePathname();

  // Hide on full booking or style quiz pages if necessary or keep minimal
  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I'm on your mobile site and would like to request an appointment.",
  });

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-brand-border py-2 px-3 lg:hidden flex items-center justify-around shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <Link
        href="/book"
        className={`flex flex-col items-center gap-1 py-1 px-2 text-[10px] uppercase tracking-wider font-semibold ${
          pathname.startsWith('/book') ? 'text-brand-teal' : 'text-brand-dark hover:text-brand-teal'
        }`}
      >
        <Calendar className="w-4 h-4" />
        <span>Book</span>
      </Link>

      <Link
        href="/services"
        className={`flex flex-col items-center gap-1 py-1 px-2 text-[10px] uppercase tracking-wider font-semibold ${
          pathname.startsWith('/services') ? 'text-brand-teal' : 'text-brand-dark hover:text-brand-teal'
        }`}
      >
        <Scissors className="w-4 h-4" />
        <span>Services</span>
      </Link>

      <Link
        href="/ai-assistant"
        className={`flex flex-col items-center gap-1 py-1 px-2 text-[10px] uppercase tracking-wider font-semibold ${
          pathname.startsWith('/ai-assistant') ? 'text-brand-teal' : 'text-brand-dark hover:text-brand-teal'
        }`}
      >
        <Sparkles className="w-4 h-4 text-brand-gold" />
        <span>AI Concierge</span>
      </Link>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 py-1 px-2 text-[10px] uppercase tracking-wider font-semibold text-[#25D366]"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
