import React from 'react';
import Link from 'next/link';
import { Sparkles, CalendarCheck, MessageSquare, Tag, Mic, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { AI_FEATURES } from '../../lib/data';

const ICON_MAP: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  zap: CalendarCheck,
  'heart-handshake': MessageSquare,
  crown: Tag,
  'shield-check': Mic,
};

export function AIFeaturesSection() {
  return (
    <section className="py-20 lg:py-32 bg-brand-surface text-white relative overflow-hidden border-b border-white/10">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="INTELLIGENT TECHNOLOGY"
          title="A SMARTER GROOMING EXPERIENCE"
          description="Technology that makes your barbershop experience easier — without getting in the way. Tailored recommendations, natural booking, and 24/7 grooming concierge."
          align="center"
          theme="dark"
        />

        {/* 5 Feature Cards Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {AI_FEATURES.map((feature, idx) => {
            const IconComponent = ICON_MAP[feature.icon] || Sparkles;
            const isWide = idx === 3 || idx === 4;

            return (
              <div
                key={feature.number}
                className={`group bg-[#1F2123] border border-white/10 hover:border-brand-teal p-8 flex flex-col justify-between transition-all duration-300 shadow-darkCard relative overflow-hidden ${
                  isWide ? 'lg:col-span-1' : ''
                }`}
              >
                {/* Accent Top Border on Hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-brand-gold font-semibold tracking-widest">
                      {feature.number}
                    </span>
                  </div>

                  <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] font-semibold block mb-1">
                    {feature.subtitle}
                  </span>

                  <h3 className="font-serif text-2xl font-medium text-white group-hover:text-brand-teal transition-colors">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={feature.link}
                    className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-teal group-hover:text-white flex items-center gap-1.5 transition-colors"
                  >
                    <span>{feature.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Banner */}
        <div className="mt-14 p-8 bg-brand-black border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-serif text-xl sm:text-2xl text-white">
              Ready to find your ideal style?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-300 font-light mt-1">
              Answer 5 simple questions to get tailored haircut and barber recommendations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/style-recommendation"
              className="px-6 py-3 bg-brand-teal text-white hover:bg-brand-teal-hover text-xs font-semibold tracking-[0.2em] uppercase transition-colors"
            >
              START STYLE QUIZ
            </Link>
            <Link
              href="/ai-assistant"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-[0.2em] uppercase border border-white/20 transition-colors"
            >
              CHAT WITH CONCIERGE
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
