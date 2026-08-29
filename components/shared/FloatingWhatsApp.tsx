'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export function FloatingWhatsApp() {
  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I'm reaching out from your website for quick assistance.",
  });

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 sm:bottom-6 left-4 sm:left-6 z-40 group flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#1EBE5D] transition-all duration-300 transform hover:scale-105 border border-white/20"
      title="Chat directly on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
