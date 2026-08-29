import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Award, Scissors, Calendar, ArrowRight } from 'lucide-react';
import { Barber } from '../../lib/types';

interface BarberCardProps {
  barber: Barber;
}

export function BarberCard({ barber }: BarberCardProps) {
  return (
    <div className="group bg-white border border-brand-border hover:border-brand-teal transition-all duration-300 flex flex-col overflow-hidden shadow-subtle hover:shadow-card">
      {/* Portrait with consistent editorial framing */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900">
        <Image
          src={barber.image}
          alt={`Portrait of Master Barber ${barber.name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Experience Badge */}
        <div className="absolute top-3 left-3 bg-brand-dark/90 backdrop-blur-sm text-brand-gold text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 border border-brand-gold/20 flex items-center gap-1.5">
          <Award className="w-3 h-3 text-brand-gold" />
          <span>{barber.experienceYears} Yrs Mastery</span>
        </div>

        {/* Rating overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
            <span className="font-semibold">{barber.rating}</span>
            <span className="text-neutral-300 text-[10px]">({barber.reviewCount})</span>
          </div>
          <span className="text-[10px] tracking-wider uppercase text-neutral-300 font-mono">
            {barber.workingHours.split(' - ')[0]}
          </span>
        </div>
      </div>

      {/* Barber Details */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] text-brand-teal font-semibold uppercase tracking-[0.2em] block">
            {barber.title}
          </span>
          <h3 className="font-serif text-2xl font-medium text-brand-dark mt-1 group-hover:text-brand-teal transition-colors">
            {barber.name}
          </h3>
          <p className="text-xs text-neutral-600 font-medium mt-1 flex items-center gap-1.5">
            <Scissors className="w-3 h-3 text-brand-teal" />
            <span>{barber.specialty}</span>
          </p>

          <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light line-clamp-2 leading-relaxed">
            {barber.bio}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between gap-3">
          <Link
            href={`/barbers/${barber.slug}`}
            className="text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide flex items-center gap-1 group-hover:gap-1.5 transition-all"
          >
            <span>View Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
          </Link>
          <Link
            href={`/book?barber=${barber.id}`}
            className="px-4 py-2 bg-brand-dark text-white hover:bg-brand-teal text-[11px] font-medium tracking-wider uppercase transition-colors flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Chair</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
