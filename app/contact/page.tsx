'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../../lib/data';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';
import { SectionHeading } from '../../components/ui/SectionHeading';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = generateWhatsAppInquiryUrl({
    customMessage: "Hi Atelier CutsGood, I am reaching out from your contact page for assistance with services and appointments.",
  });

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            STUDIO & CONCIERGE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Connect with Atelier CutsGood
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Whether inquiring about wedding party reservations, bespoke consultations, or visiting our studio, our team is here to assist.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Studio Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-medium text-brand-dark mb-4">
                Studio Information
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                Located in the historic Tribeca district with dedicated private valet and vintage lounge.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 p-4 bg-white border border-brand-border shadow-subtle">
                <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-dark block">Address</span>
                  <p className="text-xs text-neutral-600 mt-0.5">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white border border-brand-border shadow-subtle">
                <Phone className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-dark block">Telephone</span>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xs text-neutral-600 hover:text-brand-teal mt-0.5 block">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white border border-brand-border shadow-subtle">
                <Mail className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-dark block">Concierge Email</span>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="text-xs text-neutral-600 hover:text-brand-teal mt-0.5 block">
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white border border-brand-border shadow-subtle">
                <Clock className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div className="w-full">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">Hours of Craft</span>
                  <div className="space-y-1 text-xs text-neutral-600">
                    {BUSINESS_INFO.openingHours.map((h) => (
                      <div key={h.days} className="flex justify-between">
                        <span>{h.days}</span>
                        <span className="font-mono">{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Box */}
            <div className="p-6 bg-[#18231E] border border-brand-teal/30 text-white space-y-3">
              <div className="flex items-center gap-2 text-brand-gold text-xs font-semibold uppercase tracking-wider">
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Instant Concierge Chat</span>
              </div>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Connect directly on WhatsApp for immediate replies regarding chair openings and customized bookings.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-bold tracking-wider uppercase transition-colors"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white border border-brand-border p-8 sm:p-10 shadow-card">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-brand-dark">
                  Message Dispatched
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-sm mx-auto font-light">
                  Thank you for contacting Atelier CutsGood. Our concierge will review your message and reply promptly within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-brand-dark text-white text-xs font-semibold uppercase tracking-wider hover:bg-brand-teal transition-colors mt-4"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-brand-dark">
                    Send Us a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                    Fill out the form below and our studio team will respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Julian Montgomery"
                      className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-xs sm:text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="julian@domain.com"
                      className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-xs sm:text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-xs sm:text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-xs sm:text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                    >
                      <option>General Inquiry</option>
                      <option>Wedding / Private Event</option>
                      <option>Master Barber Consultation</option>
                      <option>Apothecary Product Inquiries</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How may our studio team assist you?"
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-xs sm:text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>DISPATCH MESSAGE</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
