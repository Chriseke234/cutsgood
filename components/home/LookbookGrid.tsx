import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_IMAGES, BUSINESS_INFO } from '../../lib/data';
import { SectionHeading } from '../ui/SectionHeading';

export function LookbookGrid() {
  return (
    <section className="py-20 lg:py-28 bg-brand-bg relative border-b border-brand-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="STUDIO GALLERY"
            title="THE ATELIER LOOKBOOK"
            description="A visual study of our craft, studio atmosphere, and timeless gentlemen's styling."
            align="left"
            className="mb-0"
          />

          <a
            href={BUSINESS_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-brand-dark hover:text-brand-teal transition-colors pb-1 border-b border-brand-dark hover:border-brand-teal shrink-0"
          >
            <Instagram className="w-4 h-4 text-brand-teal" />
            <span>Follow @AtelierCutsGood</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 6 Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {LOOKBOOK_IMAGES.map((item, idx) => (
            <div
              key={idx}
              className="group relative aspect-square overflow-hidden bg-neutral-900 shadow-sm border border-brand-border"
            >
              <Image
                src={item.url}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110 filter contrast-105"
              />
              <div className="absolute inset-0 bg-brand-dark/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white">
                <span className="text-[9px] uppercase tracking-widest text-brand-gold font-semibold">
                  {item.category}
                </span>
                <p className="text-[11px] font-medium leading-tight mt-0.5 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
