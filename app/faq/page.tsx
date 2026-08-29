'use client';

import React, { useState } from 'react';
import { FAQS, BUSINESS_INFO } from '../../lib/data';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ChevronDown, MessageCircle, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Booking & Appointments', 'Services & Pricing', 'Style & Grooming', 'Products & Aftercare', 'General'];

  const filteredFaqs =
    selectedCategory === 'All'
      ? FAQS
      : FAQS.filter((f) => f.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I have a specific question that wasn't covered in your FAQ.",
  });

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            CLIENT CONCIERGE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our grooming appointments, barbershop etiquette, botanical formulations, and AI style recommendations.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase transition-all ${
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

      {/* Accordion FAQ Grid */}
      <section className="py-16 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-brand-border transition-all duration-200 overflow-hidden shadow-subtle"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:text-brand-teal transition-colors"
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-brand-dark">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-teal transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed border-t border-brand-border/60 animate-fade-in">
                    <p>{faq.answer}</p>
                    <span className="inline-block mt-3 text-[10px] uppercase tracking-wider font-semibold text-brand-teal">
                      Category: {faq.category}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions card */}
        <div className="mt-16 p-8 bg-white border border-brand-border text-center space-y-4 shadow-card">
          <div className="w-12 h-12 rounded-full bg-brand-bg flex items-center justify-center text-brand-teal mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-brand-dark">
            Still Have Questions?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 font-light max-w-md mx-auto">
            Ask our 24/7 AI Grooming Concierge or message our studio team directly on WhatsApp for personal attention.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Ask AI Assistant</span>
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
