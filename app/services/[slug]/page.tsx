import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getServices } from '@/lib/supabase';
import { Clock, Scissors, Check, MessageCircle, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import { generateWhatsAppBookingUrl } from '@/lib/whatsapp';
import { ServiceCard } from '@/components/ui/ServiceCard';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const service = await getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.name} | Atelier CutsGood Barbershop`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  const allServices = await getServices();
  const relatedServices = allServices.filter((s) => s.id !== service.id).slice(0, 3);

  const whatsappUrl = generateWhatsAppBookingUrl({
    serviceName: service.name,
  });

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-brand-border py-4">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </div>

      {/* Main Service Presentation */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Service Imagery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 border border-brand-border shadow-card">
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-brand-dark/90 backdrop-blur-sm text-brand-gold text-xs uppercase tracking-widest font-semibold px-3 py-1.5 border border-brand-gold/20">
                {service.category} Ritual
              </div>
            </div>

            {/* Inclusions Detail */}
            <div className="bg-white border border-brand-border p-8 shadow-subtle space-y-4">
              <h3 className="font-serif text-xl font-medium text-brand-dark">
                What Is Included in this Service
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {service.includes.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
                    <div className="w-4 h-4 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-brand-teal" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Summary & Details Card */}
          <div className="lg:col-span-5 space-y-6 sticky top-28">
            <div className="bg-white border border-brand-border p-8 shadow-card space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase block">
                  {service.category} Service
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-brand-dark mt-1">
                  {service.name}
                </h1>
                <div className="mt-4 flex items-center justify-between border-y border-brand-border py-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-600 block">Investment</span>
                    <span className="font-serif text-3xl font-bold text-brand-dark">${service.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-600 block">Duration</span>
                    <span className="text-sm font-semibold text-brand-dark flex items-center gap-1">
                      <Clock className="w-4 h-4 text-brand-teal inline" />
                      {service.durationMinutes} Minutes
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                {service.fullDescription}
              </p>

              {/* Perks List */}
              <div className="space-y-2 pt-2 border-t border-brand-border/60">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-dark block">
                  Service Highlights:
                </span>
                {service.perks.map((perk, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-neutral-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal shrink-0" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-brand-border">
                <Link
                  href={`/book?service=${service.id}`}
                  className="w-full py-4 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <Calendar className="w-4 h-4" />
                  <span>RESERVE THIS RITUAL</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>BOOK VIA WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-white border-t border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-2xl font-medium text-brand-dark">
              Complementary Grooming Rituals
            </h3>
            <Link
              href="/services"
              className="text-xs text-brand-teal hover:text-brand-dark font-medium tracking-wide uppercase flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.id} service={rel} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
