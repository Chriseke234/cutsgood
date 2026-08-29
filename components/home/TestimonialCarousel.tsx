'use client';

import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../lib/data';
import { SectionHeading } from '../ui/SectionHeading';

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-white relative border-b border-brand-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CLIENT VOICES"
          title="TESTIMONIALS"
          description="Reflections from gentlemen who trust Atelier CutsGood with their signature aesthetic."
          align="center"
        />

        <div className="mt-14 max-w-3xl mx-auto">
          <div className="bg-brand-bg border border-brand-border p-8 sm:p-12 relative shadow-card">
            {/* Top quote icon */}
            <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center text-brand-teal mb-6 shadow-sm">
              <Quote className="w-5 h-5" />
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-4">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
              ))}
            </div>

            {/* Quote text */}
            <blockquote className="font-serif text-xl sm:text-2xl text-brand-dark font-normal leading-relaxed italic">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            {/* Author info */}
            <div className="mt-8 pt-6 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-dark text-brand-gold font-serif font-bold text-sm flex items-center justify-center">
                  {current.initials}
                </div>
                <div>
                  <h4 className="font-serif text-base font-semibold text-brand-dark">{current.author}</h4>
                  <p className="text-xs text-neutral-600 font-light">{current.role} • <span className="text-brand-teal font-medium">{current.service}</span></p>
                </div>
              </div>

              {/* Navigation controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  aria-label="Previous Testimonial"
                  className="w-9 h-9 rounded-full bg-white border border-brand-border hover:border-brand-teal hover:text-brand-teal flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-neutral-600 px-1">
                  {currentIndex + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  aria-label="Next Testimonial"
                  className="w-9 h-9 rounded-full bg-white border border-brand-border hover:border-brand-teal hover:text-brand-teal flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
