'use client';

import React from 'react';
import Link from 'next/link';
import { X, Phone, Clock, MapPin, Sparkles, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../../lib/data';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activePath: string;
}

export function MobileMenu({ isOpen, onClose, activePath }: MobileMenuProps) {
  if (!isOpen) return null;

  const links = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services & Pricing', href: '/services' },
    { name: 'Master Barbers', href: '/barbers' },
    { name: 'AI Grooming Assistant', href: '/ai-assistant', highlight: true },
    { name: 'AI Style Consultation', href: '/style-recommendation' },
    { name: 'Grooming Journal', href: '/blog' },
    { name: 'Apothecary Shop', href: '/shop' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact & Studio', href: '/contact' },
  ];

  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I'm browsing from my phone and have a question about booking an appointment.",
  });

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      {/* Dark Backdrop */}
      <div
        className="fixed inset-0 bg-brand-dark/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Drawer */}
      <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="p-6 border-b border-brand-border flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-[0.12em] text-brand-dark">
              ATELIER
            </span>
            <span className="text-[9px] tracking-[0.3em] text-brand-muted uppercase font-sans font-medium">
              CUTSGOOD
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Navigation"
            className="p-2 text-brand-dark hover:text-brand-teal transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Links Navigation */}
        <nav className="p-6 space-y-4" aria-label="Mobile Navigation">
          {links.map((link) => {
            const isActive = link.href === '/' ? activePath === '/' : activePath.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={onClose}
                className={`flex items-center justify-between py-2 text-base font-medium transition-colors border-b border-brand-border/40 ${
                  isActive
                    ? 'text-brand-teal font-semibold'
                    : link.highlight
                    ? 'text-brand-teal font-semibold'
                    : 'text-brand-dark hover:text-brand-teal'
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.highlight && <Sparkles className="w-4 h-4 text-brand-teal" />}
                  {link.name}
                </span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />}
              </Link>
            );
          })}
        </nav>

        {/* Quick Contact & Action Footer */}
        <div className="p-6 bg-brand-bg border-t border-brand-border space-y-4">
          <div className="space-y-2 text-xs text-brand-muted">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-brand-teal shrink-0" />
              <span className="truncate">{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-brand-teal shrink-0" />
              <span>Mon-Fri: 8AM-8PM | Sat: 9AM-7PM</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-brand-teal shrink-0" />
              <span>{BUSINESS_INFO.phone}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-3 px-3 bg-[#25D366] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#1EBE5D] transition-colors rounded-sm text-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/book"
              onClick={onClose}
              className="flex items-center justify-center py-3 px-3 bg-brand-dark text-white text-xs font-semibold tracking-wider uppercase hover:bg-brand-teal transition-colors rounded-sm text-center"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
