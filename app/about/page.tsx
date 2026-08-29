import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Award, ShieldCheck, HeartHandshake, Sparkles, Scissors, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, BARBERS } from '@/lib/data';
import { BarberCard } from '@/components/ui/BarberCard';

export const metadata = {
  title: `About Us | ${BUSINESS_INFO.name}`,
  description: 'Learn about the heritage, craftsmanship discipline, and master barbers behind Atelier CutsGood.',
};

export default function AboutPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Page Header */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            HERITAGE & CRAFT
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Traditional discipline. Contemporary refinement.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Founded in 2018, Atelier CutsGood was conceived as a sanctuary for gentlemen who appreciate unhurried service, millimeter precision, and thoughtful modern styling.
          </p>
        </div>
      </section>

      {/* Main Philosophy & Imagery */}
      <section className="py-20 lg:py-28 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase block">
              OUR MANIFESTO
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-dark leading-tight">
              A haircut is more than grooming. It is your non-verbal introduction.
            </h2>
            <div className="w-12 h-[2px] bg-brand-dark my-4" />

            <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              We reject the factory model of 15-minute conveyor-belt haircuts. At Atelier CutsGood, every service is allotted generous time to ensure thorough consultations on your face structure, hair growth swirls, and personal styling routine.
            </p>

            <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
              Our craftsmen blend British scissor-over-comb architecture with Italian straight-razor tapering. The result is a cut that looks sharp the day you leave the chair and settles effortlessly into place as it grows out over four weeks.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="p-4 bg-white border border-brand-border shadow-sm">
                <span className="font-serif text-3xl font-bold text-brand-dark block">40+</span>
                <span className="text-xs text-neutral-600 font-medium uppercase tracking-wider mt-1 block">Years Combined Mastery</span>
              </div>
              <div className="p-4 bg-white border border-brand-border shadow-sm">
                <span className="font-serif text-3xl font-bold text-brand-dark block">100%</span>
                <span className="text-xs text-neutral-600 font-medium uppercase tracking-wider mt-1 block">Organic Botanical Formulations</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 shadow-2xl border border-brand-border">
              <Image
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80"
                alt="Inside the Atelier CutsGood studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Standards & Hygiene Code */}
      <section className="py-20 bg-white border-y border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="UNCOMPROMISING STANDARDS"
            title="THE ATELIER PROTOCOL"
            description="How we ensure every visit delivers absolute peace of mind and luxury."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-brand-bg border border-brand-border">
              <ShieldCheck className="w-8 h-8 text-brand-teal mb-4" />
              <h3 className="font-serif text-xl font-medium text-brand-dark mb-2">Hospital-Grade Sterilization</h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                Every single razor blade is single-use and disposed in medical sharps containers. All shears and clipper attachments undergo dual-stage hospital ultrasonic cleansing between every appointment.
              </p>
            </div>

            <div className="p-8 bg-brand-bg border border-brand-border">
              <Sparkles className="w-8 h-8 text-brand-teal mb-4" />
              <h3 className="font-serif text-xl font-medium text-brand-dark mb-2">Small-Batch Apothecary</h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                We formulate our own paraben-free, sulfate-free pomades, beard oils, and cold-pressed steam towels infused with pure Moroccan argan and French lavender essential oils.
              </p>
            </div>

            <div className="p-8 bg-brand-bg border border-brand-border">
              <Clock className="w-8 h-8 text-brand-teal mb-4" />
              <h3 className="font-serif text-xl font-medium text-brand-dark mb-2">Punctual Appointments</h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                We respect your busy calendar. Our smart scheduling and chair management ensure you are welcomed promptly without chaotic waiting room delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Barbers Showcase */}
      <section className="py-20 lg:py-28 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="MEET OUR TEAM"
          title="MASTER CRAFTSMEN"
          description="Book with any of our master craftsmen for your next ritual."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BARBERS.map((barber) => (
            <BarberCard key={barber.id} barber={barber} />
          ))}
        </div>
      </section>
    </div>
  );
}
