import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Scissors, Sparkles, Flame, Palette, HeartHandshake, Crown, ShieldCheck, Zap, ArrowRight, Clock } from 'lucide-react';
import { Service } from '../../lib/types';

const ICON_MAP = {
  scissors: Scissors,
  sparkles: Sparkles,
  flame: Flame,
  palette: Palette,
  'heart-handshake': HeartHandshake,
  crown: Crown,
  'shield-check': ShieldCheck,
  zap: Zap,
};

interface ServiceCardProps {
  service: Service;
  variant?: 'horizontal' | 'vertical';
}

export function ServiceCard({ service, variant = 'horizontal' }: ServiceCardProps) {
  const IconComponent = ICON_MAP[service.iconName] || Scissors;

  if (variant === 'vertical') {
    return (
      <div className="group bg-white border border-brand-border hover:border-brand-teal transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-subtle hover:shadow-card">
        {/* Card Image */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-neutral-100">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/10 transition-colors" />
          {service.popular && (
            <span className="absolute top-3 right-3 bg-brand-dark text-brand-gold text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1">
              Popular Ritual
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-full bg-brand-bg flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <IconComponent className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-neutral-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {service.durationMinutes} mins
              </span>
            </div>

            <h3 className="font-serif text-xl font-medium text-brand-dark group-hover:text-brand-teal transition-colors">
              {service.name}
            </h3>

            <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light line-clamp-2 leading-relaxed">
              {service.shortDescription}
            </p>

            {/* Perks Preview */}
            <div className="mt-4 pt-4 border-t border-brand-border/60 space-y-1.5">
              {service.perks.slice(0, 3).map((perk, idx) => (
                <div key={idx} className="flex items-center gap-2 text-[11px] text-neutral-600">
                  <span className="w-1 h-1 rounded-full bg-brand-teal shrink-0" />
                  <span className="truncate">{perk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between">
            <div>
              <span className="text-[10px] text-neutral-600 uppercase tracking-widest block">Price</span>
              <span className="font-serif text-xl font-bold text-brand-dark">${service.price}</span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/services/${service.slug}`}
                className="text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide underline underline-offset-4"
              >
                Details
              </Link>
              <Link
                href={`/book?service=${service.id}`}
                className="px-3.5 py-1.5 bg-brand-dark text-white hover:bg-brand-teal text-[11px] font-medium tracking-wider uppercase transition-colors"
              >
                Book
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Horizontal Card (Reference Layout)
  return (
    <div className="group bg-white border border-brand-border hover:border-brand-teal transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between shadow-subtle hover:shadow-card relative">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
            <IconComponent className="w-5 h-5" />
          </div>
          <div className="text-right">
            <span className="font-serif text-2xl font-bold text-brand-dark">${service.price}</span>
            <span className="text-[11px] text-neutral-600 block flex items-center justify-end gap-1 font-mono">
              <Clock className="w-3 h-3 inline" /> {service.durationMinutes}m
            </span>
          </div>
        </div>

        <h3 className="font-serif text-xl font-medium text-brand-dark group-hover:text-brand-teal transition-colors">
          {service.name}
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
          {service.shortDescription}
        </p>

        {service.popular && (
          <span className="inline-block mt-3 bg-brand-sand text-brand-dark text-[9px] uppercase tracking-widest font-semibold px-2 py-0.5">
            Client Favorite
          </span>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between">
        <Link
          href={`/services/${service.slug}`}
          className="text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide flex items-center gap-1 group-hover:gap-1.5 transition-all"
        >
          <span>Explore details</span>
          <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
        </Link>
        <Link
          href={`/book?service=${service.id}`}
          className="px-3.5 py-1.5 bg-brand-dark text-white hover:bg-brand-teal text-[11px] font-medium tracking-wider uppercase transition-colors"
        >
          Book
        </Link>
      </div>
    </div>
  );
}
