import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Award, Sparkles, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, BARBERS, ABOUT_HERO_SLIDES } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PageHeroCarousel } from '@/components/shared/PageHeroCarousel';

export const metadata = {
  title: 'About Us | Heritage & Craft | Atelier CutsGood',
  description: 'Learn about the heritage, craftsmanship, and surgical discipline behind Atelier CutsGood. Dedicated to classic grooming rituals and modern gentleman care since 2018.',
};

export default function AboutPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Atmospheric Background Hero Carousel */}
      <PageHeroCarousel slides={ABOUT_HERO_SLIDES} />

      {/* 1. Atelier Manifesto & Heritage Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Atmospheric Atelier Photography with Floating Badge */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[480px] sm:h-[540px] w-full overflow-hidden shadow-card border border-brand-border group">
                <Image
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80"
                  alt="Master barber crafting a precision taper cut at Atelier CutsGood"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Heritage Badge */}
              <div className="absolute -bottom-6 -right-6 sm:bottom-6 sm:-right-6 bg-brand-dark text-white p-6 shadow-2xl border border-brand-gold/30 hidden sm:block max-w-[220px]">
                <span className="font-mono text-xs text-brand-gold uppercase tracking-widest block mb-1">
                  FOUNDED
                </span>
                <span className="font-serif text-3xl font-bold tracking-tight block">
                  {BUSINESS_INFO.established}
                </span>
                <span className="text-xs text-neutral-300 font-light leading-snug mt-1 block">
                  Preserving surgical scissorcraft & authentic hospitality.
                </span>
              </div>
            </div>

            {/* Right Column: Story & Philosophy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
                OUR PHILOSOPHY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark tracking-tight leading-tight">
                Where Time-Honored Tradition Meets Modern Confidence
              </h2>

              <p className="mt-6 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Atelier CutsGood was founded in 2018 on a fundamental belief: a haircut is not a rushed chore, but a refined ritual of personal dignity. We deliberately rejected the fast-paced, conveyor-belt barbershop model in favor of unhurried appointments, millimeter accuracy, and genuine human relationship.
              </p>

              <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Our craftsmen are master barbers with decades of combined international discipline. From our complimentary single-malt bar to our bespoke style consultations, every detail is crafted to make you look and feel exceptionally confident.
              </p>

              {/* 4 Core Pillars */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BUSINESS_INFO.features.map((feature, i) => (
                  <div key={i} className="p-4 bg-brand-bg border border-brand-border/80 card-hover-lift">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-dark">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-500 font-light leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-4">
                <Link
                  href="/book"
                  className="px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200 shadow-sm"
                >
                  RESERVE YOUR CHAIR
                </Link>
                <Link
                  href="/services"
                  className="px-8 py-3.5 bg-transparent text-brand-dark hover:text-brand-teal border border-brand-border hover:border-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200"
                >
                  OUR SERVICES
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Animated Stats Grid */}
      <section className="py-16 bg-brand-surface text-white border-b border-white/10">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-brand-gold tracking-tight block">
                40+
              </span>
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-300 mt-2 block">
                Combined Years Mastery
              </span>
            </div>

            <div className="p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight block">
                12,000+
              </span>
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-300 mt-2 block">
                Precision Cuts Crafted
              </span>
            </div>

            <div className="p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-brand-gold tracking-tight block">
                4.97
              </span>
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-300 mt-2 block">
                Average Client Rating
              </span>
            </div>

            <div className="p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight block">
                100%
              </span>
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-300 mt-2 block">
                Organic Botanical Formulations
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hospital-Grade Hygiene & Sterilization Protocol */}
      <section id="hygiene" className="scroll-mt-24 py-20 lg:py-28 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="UNCOMPROMISING STANDARDS"
          title="THE ATELIER HYGIENE PROTOCOL"
          description="Your wellness is our utmost priority. We adhere to medical-grade sanitation routines across every station, tool, and linen."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-brand-border p-8 card-hover-lift group">
            <div className="w-12 h-12 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300 mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-medium text-brand-dark mb-3">
              Single-Use Platinum Blades
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
              Every straight-razor shave and hairline clean-up utilizes a brand-new, factory-sealed surgical stainless steel razor blade disposed of in medical sharps containers after each client.
            </p>
          </div>

          <div className="bg-white border border-brand-border p-8 card-hover-lift group">
            <div className="w-12 h-12 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300 mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-medium text-brand-dark mb-3">
              Ultrasonic Shear Sterilization
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
              All Japanese steel shears, clipper attachments, and styling combs undergo hospital-grade Barbicide soaking and ultrasonic ultraviolet sterilization between appointments.
            </p>
          </div>

          <div className="bg-white border border-brand-border p-8 card-hover-lift group">
            <div className="w-12 h-12 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300 mb-6">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-medium text-brand-dark mb-3">
              Fresh Steamed Eucalyptus Linens
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
              Every cape, neck wrap, and hot steam towel is laundered at high thermal temperatures, individually sealed, and infused with therapeutic organic eucalyptus oils.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Meet The Team Preview */}
      <section className="py-20 lg:py-24 bg-white border-t border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-2 block">
                THE CRAFTSMEN
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-dark tracking-tight">
                Meet the Master Barbers
              </h2>
            </div>
            <Link
              href="/barbers"
              className="mt-4 md:mt-0 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal hover:text-brand-dark flex items-center gap-1.5 transition-colors"
            >
              <span>View Full Team & Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BARBERS.map((barber) => (
              <div key={barber.id} className="bg-brand-bg border border-brand-border p-5 card-hover-lift group">
                <div className="relative w-full h-64 overflow-hidden mb-4 bg-neutral-200">
                  <Image
                    src={barber.image}
                    alt={barber.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-teal block">
                  {barber.title}
                </span>
                <h3 className="font-serif text-xl font-medium text-brand-dark mt-0.5">
                  {barber.name}
                </h3>
                <p className="text-xs text-neutral-500 font-light mt-1 line-clamp-2">
                  {barber.specialty}
                </p>
                <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-neutral-600">
                    {barber.experienceYears} Years Exp
                  </span>
                  <Link
                    href={`/barbers/${barber.slug}`}
                    className="text-xs font-semibold uppercase tracking-wider text-brand-teal hover:text-brand-dark"
                  >
                    Profile &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
