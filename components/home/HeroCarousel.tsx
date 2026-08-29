'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../../lib/data';

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Auto-rotation every 6 seconds, pauses on hover / interaction
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      aria-label="Hero Carousel"
      className="relative w-full h-[640px] sm:h-[700px] lg:h-[760px] bg-brand-dark overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with Priority */}
            <div className="relative w-full h-full">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center filter brightness-[0.78] contrast-[1.08] scale-105 transition-transform duration-[8000ms]"
                style={{
                  transform: isActive ? 'scale(1)' : 'scale(1.06)',
                }}
              />
              {/* Radial & Linear Overlays for Editorial Contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/65 to-brand-dark/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
            </div>

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl text-left text-white">
                  {/* Eyebrow badge */}
                  <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase animate-fade-in">
                    <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{slide.eyebrow}</span>
                  </div>

                  {/* Headline */}
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-normal leading-[1.08] tracking-tight whitespace-pre-line text-white">
                    {slide.headline}
                  </h1>

                  {/* Supporting Paragraph */}
                  <p className="mt-5 text-sm sm:text-base lg:text-lg text-neutral-200 font-light leading-relaxed max-w-xl">
                    {slide.description}
                  </p>

                  {/* Call to Actions */}
                  <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
                    <Link
                      href={slide.ctaLink}
                      className="px-7 py-3.5 bg-brand-teal text-white hover:bg-brand-teal-hover text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-brand-teal/20"
                    >
                      <span>{slide.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {slide.secondaryText && (
                      <Link
                        href={slide.secondaryLink}
                        className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm text-xs font-semibold tracking-[0.2em] uppercase border border-white/20 transition-all duration-200"
                      >
                        {slide.secondaryText}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-dark/40 hover:bg-brand-dark/80 text-white backdrop-blur-sm border border-white/10 flex items-center justify-center transition-all group"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:-translate-x-0.5" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-brand-dark/40 hover:bg-brand-dark/80 text-white backdrop-blur-sm border border-white/10 flex items-center justify-center transition-all group"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5" />
      </button>

      {/* Pagination Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 ${
              idx === currentIndex
                ? 'w-8 h-1.5 bg-brand-teal'
                : 'w-2 h-1.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
