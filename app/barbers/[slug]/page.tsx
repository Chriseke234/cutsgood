import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBarberBySlug, getBarbers } from '@/lib/supabase';
import { Star, Award, Calendar, Clock, Scissors, MessageCircle, ArrowLeft } from 'lucide-react';
import { generateWhatsAppBookingUrl } from '@/lib/whatsapp';
import { BarberCard } from '@/components/ui/BarberCard';

interface BarberPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const barbers = await getBarbers();
  return barbers.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: BarberPageProps) {
  const barber = await getBarberBySlug(params.slug);
  if (!barber) return { title: 'Barber Not Found' };
  return {
    title: `${barber.name} | Master Barber Portfolio | Atelier CutsGood`,
    description: barber.bio,
  };
}

export default async function BarberDetailPage({ params }: BarberPageProps) {
  const barber = await getBarberBySlug(params.slug);
  if (!barber) notFound();

  const allBarbers = await getBarbers();
  const otherBarbers = allBarbers.filter((b) => b.id !== barber.id);

  const whatsappUrl = generateWhatsAppBookingUrl({
    barberName: barber.name,
  });

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-brand-border py-4">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/barbers"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Barbers</span>
          </Link>
        </div>
      </div>

      {/* Main Barber Profile */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900 border border-brand-border shadow-card">
              <Image
                src={barber.image}
                alt={barber.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute top-4 left-4 bg-brand-dark/90 backdrop-blur-sm text-brand-gold text-xs uppercase tracking-widest font-semibold px-3 py-1.5 border border-brand-gold/20 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-brand-gold" />
                <span>{barber.experienceYears} Years Mastery</span>
              </div>
            </div>

            {/* Barber Quote */}
            <div className="mt-6 p-6 bg-white border border-brand-border shadow-subtle italic text-sm text-neutral-700 font-serif leading-relaxed">
              &ldquo;{barber.quote}&rdquo;
            </div>
          </div>

          {/* Right: Info & Booking */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase block">
                {barber.title}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-medium text-brand-dark mt-1">
                {barber.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-neutral-600 border-y border-brand-border py-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  <span className="font-semibold text-brand-dark">{barber.rating}</span>
                  <span>({barber.reviewCount} client reviews)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-brand-teal" />
                  <span>{barber.workingHours}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-xl font-medium text-brand-dark">Biography & Craft</h3>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                {barber.bio}
              </p>
            </div>

            {/* Specialties */}
            <div className="space-y-3 pt-2">
              <h3 className="font-serif text-xl font-medium text-brand-dark">Key Specialties</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {barber.specialtiesList.map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-white border border-brand-border text-xs text-neutral-700 font-medium">
                    <Scissors className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Working Days */}
            <div className="p-4 bg-white border border-brand-border space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-neutral-600 font-semibold block">
                Chair Availability:
              </span>
              <div className="flex flex-wrap gap-2">
                {barber.workingDays.map((day) => (
                  <span key={day} className="px-3 py-1 bg-brand-bg text-brand-dark text-xs font-mono font-medium border border-brand-border">
                    {day}
                  </span>
                ))}
              </div>
            </div>

            {/* Booking Actions */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link
                href={`/book?barber=${barber.id}`}
                className="flex-1 py-4 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK WITH {barber.name.toUpperCase()}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-6 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle className="w-4 h-4" />
                <span>ASK ON WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other Barbers Carousel */}
      <section className="py-16 bg-white border-t border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-serif text-2xl font-medium text-brand-dark mb-8">
            Other Atelier Master Craftsmen
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherBarbers.map((b) => (
              <BarberCard key={b.id} barber={b} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
