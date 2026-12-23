'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../../lib/data';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export function Footer() {
  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I'm reaching out from your website footer regarding services and appointments.",
  });

  return (
    <footer className="bg-brand-dark text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-[0.15em] text-white">
                ATELIER
              </span>
              <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-sans font-medium -mt-1">
                CUTSGOOD • MASTER BARBERING
              </span>
            </Link>

            <p className="text-sm text-neutral-300 max-w-md leading-relaxed font-light">
              Precision grooming, timeless scissorcraft, and personalized style consultations in an editorial atelier setting. Built for gentlemen who value quiet confidence.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-teal text-white hover:bg-brand-teal-hover text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-300 font-light">
              <li>
                <Link href="/" className="hover:text-brand-teal transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-teal transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-teal transition-colors">Services & Menu</Link>
              </li>
              <li>
                <Link href="/barbers" className="hover:text-brand-teal transition-colors">Master Barbers</Link>
              </li>
              <li>
                <Link href="/style-recommendation" className="hover:text-brand-teal transition-colors">Style Consultation</Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="hover:text-brand-teal transition-colors">Studio Concierge</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-teal transition-colors">Grooming Journal</Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-brand-teal transition-colors">Apothecary Shop</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand-teal transition-colors">Client FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Services Menu */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Signature Rituals
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-300 font-light">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-brand-teal transition-colors flex items-center justify-between group"
                  >
                    <span>{s.name}</span>
                    <span className="text-xs text-neutral-400 group-hover:text-brand-gold font-mono">${s.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Studio & Hours
            </h4>
            <div className="space-y-3 text-xs text-neutral-300 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-teal shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-brand-teal">
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-teal shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-brand-teal">
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <div className="flex items-center gap-2 font-medium text-white">
                  <Clock className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Hours of Craft</span>
                </div>
                {BUSINESS_INFO.openingHours.map((h) => (
                  <div key={h.days} className="flex justify-between text-[11px] text-neutral-400">
                    <span>{h.days}</span>
                    <span>{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Local Schema Tag */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-light">
          <div>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. Precision Barbering &amp; Timeless Grooming.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="hover:text-white transition-colors">Booking Policy</Link>
            <Link href="/about#hygiene" className="hover:text-white transition-colors">Studio Hygiene Code</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact Concierge</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
