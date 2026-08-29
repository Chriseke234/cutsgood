import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Scissors, Sparkles, Flame, Palette, HeartHandshake, Crown, ArrowRight, Clock, Check } from 'lucide-react';
import { Service } from '@/lib/types';

const ICON_MAP: Record<string, React.ElementType> = {
  scissors: Scissors,
  sparkles: Sparkles,
  flame: Flame,
  palette: Palette,
  'heart-handshake': HeartHandshake,
  crown: Crown,
};

interface ServiceCardProps {
  service: Service;
  variant?: 'horizontal' | 'vertical';
}

export function ServiceCard({ service, variant = 'horizontal' }: ServiceCardProps) {
  const IconComponent = ICON_MAP[service.iconName] || Scissors;

  if (variant === 'vertical') {
    return (
      <div className="bg-white border border-brand-border hover:border-brand-teal flex flex-col justify-between p-6 sm:p-8 card-hover-lift group relative overflow-hidden transition-all duration-300">
        {/* Popular Ribbon */}
        {service.popular && (
          <div className="absolute top-4 right-4 bg-brand-gold/15 text-brand-dark border border-brand-gold/40 text-[10px] font-semibold tracking-widest uppercase px-2.5 py-0.5">
            SIGNATURE
          </div>
        )}

        <div>
          {/* Card Image */}
          {service.image && (
            <div className="relative w-full h-48 mb-6 overflow-hidden bg-neutral-100">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white flex items-center gap-1.5 text-xs font-mono">
                <Clock className="w-3.5 h-3.5 text-brand-gold" />
                <span>{service.durationMinutes} MINS</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
              <IconComponent className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold tracking-widest text-brand-teal uppercase">
              {service.category}
            </span>
          </div>

          <h3 className="font-serif text-2xl font-medium text-brand-dark group-hover:text-brand-teal transition-colors">
            {service.name}
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
            {service.shortDescription}
          </p>

          {/* Perks list */}
          {service.perks && (
            <ul className="mt-4 space-y-1.5 pt-3 border-t border-brand-border/60">
              {service.perks.slice(0, 3).map((perk, i) => (
                <li key={i} className="flex items-center text-xs text-neutral-500 font-light gap-2">
                  <Check className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                  <span className="truncate">{perk}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-8 pt-4 border-t border-brand-border flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-400 uppercase tracking-widest block font-mono">Price</span>
            <span className="font-serif text-2xl font-bold text-brand-dark">
              ${service.price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/services/${service.slug}`}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-600 hover:text-brand-teal transition-colors py-2 px-3"
            >
              Details
            </Link>

            <Link
              href={`/book?service=${service.id}`}
              className="px-4 py-2 bg-brand-dark hover:bg-brand-teal text-white text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-200 shadow-sm"
            >
              Book
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Horizontal Card (Used on Homepage)
  return (
    <div className="bg-white border border-brand-border hover:border-brand-teal p-6 sm:p-7 card-hover-lift flex flex-col justify-between group relative overflow-hidden transition-all duration-300">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded bg-brand-bg border border-brand-border flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
            <IconComponent className="w-5 h-5" />
          </div>

          <div className="text-right">
            <span className="font-serif text-2xl font-bold text-brand-dark group-hover:text-brand-teal transition-colors">
              ${service.price}
            </span>
            <span className="block text-[10px] text-neutral-400 font-mono -mt-1">
              {service.durationMinutes} min
            </span>
          </div>
        </div>

        <span className="text-[10px] font-semibold tracking-[0.2em] text-brand-teal uppercase block mb-1">
          {service.category}
        </span>

        <h3 className="font-serif text-xl font-medium text-brand-dark group-hover:text-brand-teal transition-colors">
          {service.name}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed line-clamp-2">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between">
        <Link
          href={`/services/${service.slug}`}
          className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500 hover:text-brand-teal flex items-center gap-1 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>

        <Link
          href={`/book?service=${service.id}`}
          className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-teal hover:text-brand-dark transition-colors"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
