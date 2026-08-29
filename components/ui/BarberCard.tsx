import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock, Scissors, ArrowRight } from 'lucide-react';
import { Barber } from '@/lib/types';

interface BarberCardProps {
  barber: Barber;
}

export function BarberCard({ barber }: BarberCardProps) {
  return (
    <div className="bg-white border border-brand-border hover:border-brand-teal flex flex-col justify-between overflow-hidden card-hover-lift group transition-all duration-300">
      {/* Barber Portrait with Ambient Zoom */}
      <div className="relative w-full h-80 sm:h-96 overflow-hidden bg-neutral-100">
        <Image
          src={barber.image}
          alt={barber.name}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Ambient Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/85 via-brand-black/20 to-transparent" />

        {/* Experience Badge */}
        <div className="absolute top-4 left-4 bg-brand-black/75 backdrop-blur-md border border-white/15 px-3 py-1 text-white text-[10px] font-mono tracking-widest uppercase">
          {barber.experienceYears} YRS MASTERY
        </div>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-brand-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 text-white text-[11px] font-semibold flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
          <span>{barber.rating}</span>
        </div>

        {/* Bottom Overlay Content */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-mono font-medium block">
            {barber.title}
          </span>
          <h3 className="font-serif text-2xl font-medium text-white group-hover:text-brand-gold transition-colors">
            {barber.name}
          </h3>
        </div>
      </div>

      {/* Details & Action */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-start gap-2 text-xs text-neutral-600 font-light mb-4">
            <Scissors className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" />
            <span className="leading-snug">{barber.specialty}</span>
          </div>

          <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed line-clamp-3 mb-6">
            {barber.bio}
          </p>

          <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 mb-6">
            <Clock className="w-3.5 h-3.5 text-brand-teal" />
            <span>{barber.workingHours}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-brand-border flex items-center justify-between">
          <Link
            href={`/barbers/${barber.slug}`}
            className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-600 hover:text-brand-teal flex items-center gap-1 transition-colors"
          >
            <span>Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href={`/book?barber=${barber.id}`}
            className="px-4 py-2 bg-brand-dark hover:bg-brand-teal text-white text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-200 shadow-sm"
          >
            Book Chair
          </Link>
        </div>
      </div>
    </div>
  );
}
