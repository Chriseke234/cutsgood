import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ShieldCheck, Award, HeartHandshake } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  const trustPoints = [
    {
      title: "Experienced Master Barbers",
      desc: "Over 40 combined years of bespoke scissor and straight razor craft.",
    },
    {
      title: "Premium Botanical Apothecary",
      desc: "Paraben-free, cold-pressed organic pomades, beard elixirs, and tonics.",
    },
    {
      title: "Personalized Grooming Ritual",
      desc: "Every cut begins with a dedicated face shape and lifestyle consultation.",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-white relative border-b border-brand-border overflow-hidden">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 shadow-2xl border border-brand-border">
              <Image
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80"
                alt="Master barber performing a signature precision haircut"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover filter contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
            </div>

            {/* Overlapping Floating Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 bg-brand-dark text-white p-6 sm:p-8 max-w-xs border-l-4 border-brand-teal shadow-2xl hidden sm:block">
              <span className="text-[10px] tracking-[0.25em] text-brand-gold uppercase font-semibold block mb-1">
                OUR HERITAGE
              </span>
              <p className="font-serif text-lg font-normal leading-snug">
                &ldquo;A great cut is not an accessory. It is the foundation of presence.&rdquo;
              </p>
              <span className="text-xs text-neutral-300 block mt-2 font-mono">
                — Marcus Williams, Founder
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Trust Points */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-left">
              <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-2.5 block">
                ABOUT US
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-brand-dark leading-tight">
                Classic craft.<br />Modern style.
              </h2>
              <div className="w-12 h-[2px] bg-brand-dark mt-4 mb-6" />
            </div>

            <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              We believe a great haircut is far more than a routine service. It is part of how you present yourself to the world — a quiet statement of standards, discipline, and self-respect.
            </p>

            <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              At Atelier CutsGood, our master barbers combine traditional British and Italian barbering techniques with modern precision styling to create a grooming experience built around comfort, confidence, and bespoke care.
            </p>

            {/* Trust Checklist */}
            <div className="pt-4 space-y-4">
              {trustPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="w-5 h-5 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-dark">{point.title}</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-0.5">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200"
              >
                <span>LEARN MORE ABOUT US</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/barbers"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-brand-border hover:border-brand-teal text-brand-dark hover:text-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200"
              >
                MEET OUR BARBERS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
