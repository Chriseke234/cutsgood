'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PageHeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  ctaText?: string;
  ctaLink?: string;
}

interface PageHeroCarouselProps {
  slides: PageHeroSlide[];
  children?: React.ReactNode; // Optional slot for category tabs or secondary widgets
}

export function PageHeroCarousel({ slides, children }: PageHeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto rotation every 5.5s
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, slides.length]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    setTouchStart(null);
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-brand-black min-h-[380px] sm:min-h-[440px] lg:min-h-[500px] flex items-center justify-center border-b border-brand-border/60"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Atmospheric Page Header"
    >
      {/* Background Slides with Slow Ambient Ken-Burns Zoom */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
            aria-hidden={!isActive}
          >
            {/* High-res Atmospheric Image */}
            <div className={`relative w-full h-full transform transition-transform duration-[7000ms] ease-out ${
              isActive ? 'scale-105' : 'scale-100'
            }`}>
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className="object-cover object-center brightness-[0.42] contrast-[1.08]"
                sizes="100vw"
              />
            </div>

            {/* Gradient Overlays for Luxury Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/45 to-brand-black/60 pointer-events-none" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/60 pointer-events-none" />
          </div>
        );
      })}

      {/* Slide Content Layer */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center flex flex-col items-center">
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlide;
          if (!isActive) return null;

          return (
            <div
              key={slide.id}
              className="flex flex-col items-center animate-fade-in-up transition-all duration-700"
            >
              {/* Eyebrow Chip */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 mb-4 sm:mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-[0.25em] text-brand-gold uppercase">
                  {slide.eyebrow}
                </span>
              </div>

              {/* Large Serif Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.15] max-w-3xl drop-shadow-sm">
                {slide.headline}
              </h1>

              {/* Supporting Editorial Paragraph */}
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-neutral-300 font-light max-w-2xl leading-relaxed">
                {slide.description}
              </p>

              {/* Optional CTA Link */}
              {slide.ctaText && slide.ctaLink && (
                <div className="mt-6 sm:mt-8">
                  <Link
                    href={slide.ctaLink}
                    className="inline-flex items-center justify-center px-6 py-3 bg-brand-teal text-white hover:bg-white hover:text-brand-dark text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-md border border-brand-teal"
                  >
                    {slide.ctaText}
                  </Link>
                </div>
              )}
            </div>
          );
        })}

        {/* Optional Embedded Children (e.g. Category Filters) */}
        {children && <div className="w-full mt-8 sm:mt-10 relative z-30">{children}</div>}
      </div>

      {/* Subtle Slide Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 rounded-full h-1.5 ${
                idx === currentSlide
                  ? 'w-8 bg-brand-gold shadow-[0_0_8px_rgba(184,155,94,0.6)]'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}

      {/* Prev / Next Minimal Navigation Buttons (Desktop only on hover) */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-brand-teal text-white/80 hover:text-white items-center justify-center backdrop-blur-sm border border-white/10 transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-brand-teal text-white/80 hover:text-white items-center justify-center backdrop-blur-sm border border-white/10 transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
    </div>
  );
}
