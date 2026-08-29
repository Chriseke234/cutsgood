'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../../lib/data';

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Auto rotation every 6s
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Touch handlers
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
    <section
      className="relative w-full h-[620px] sm:h-[680px] lg:h-[760px] overflow-hidden bg-brand-black flex items-center justify-center border-b border-brand-border/60"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Atelier CutsGood Hero Slideshow"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
            aria-hidden={!isActive}
          >
            {/* Background Image with Ambient Slow Zoom */}
            <div className={`relative w-full h-full transform transition-transform duration-[8000ms] ease-out ${
              isActive ? 'scale-105' : 'scale-100'
            }`}>
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className="object-cover object-center brightness-[0.40] contrast-[1.12]"
                sizes="100vw"
              />
            </div>

            {/* Dark Luxury Vignette and Linear Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-brand-black/60 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black/70 via-transparent to-brand-black/70 pointer-events-none" />
          </div>
        );
      })}

      {/* Slide Content Layer */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center flex flex-col items-center">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          if (!isActive) return null;

          return (
            <div
              key={slide.id}
              className="flex flex-col items-center animate-fade-in-up transition-all duration-700"
            >
              {/* Eyebrow Chip */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 mb-5 sm:mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse-subtle" />
                <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.25em] text-brand-gold uppercase">
                  {slide.eyebrow}
                </span>
              </div>

              {/* Large Editorial Headline */}
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-white tracking-tight leading-[1.12] max-w-3xl whitespace-pre-line drop-shadow-md">
                {slide.headline}
              </h1>

              {/* Supporting Editorial Paragraph */}
              <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-neutral-200 font-light max-w-2xl leading-relaxed">
                {slide.description}
              </p>

              {/* Primary & Secondary Call to Actions */}
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <Link
                  href={slide.ctaLink}
                  className="w-full sm:w-auto px-8 py-3.5 bg-brand-teal text-white hover:bg-white hover:text-brand-dark text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-lg border border-brand-teal hover:border-white"
                >
                  {slide.ctaText}
                </Link>

                <Link
                  href={slide.secondaryLink}
                  className="w-full sm:w-auto px-8 py-3.5 bg-black/40 hover:bg-white/15 text-white text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 backdrop-blur-sm border border-white/30"
                >
                  {slide.secondaryText}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide Indicators & Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full h-1.5 ${
              idx === currentSlide
                ? 'w-10 bg-brand-gold shadow-[0_0_10px_rgba(184,155,94,0.7)]'
                : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Desktop Prev / Next Carousel Controls */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 hover:bg-brand-teal text-white/80 hover:text-white items-center justify-center backdrop-blur-md border border-white/15 transition-all duration-200"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/40 hover:bg-brand-teal text-white/80 hover:text-white items-center justify-center backdrop-blur-md border border-white/15 transition-all duration-200"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
}
