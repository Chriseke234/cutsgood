import React from 'react';
import { Scissors, Award, Sparkles, Smartphone, Check } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export function WhyChooseUs() {
  const pillars = [
    {
      title: "PRECISION",
      subtitle: "Uncompromising Detail",
      desc: "Every cut receives meticulous scissor-over-comb discipline and millimeter-accurate perimeter detailing tailored to your natural cowlicks.",
      icon: Scissors,
    },
    {
      title: "EXPERIENCE",
      subtitle: "Master Craftsmen",
      desc: "Over 40 combined years of international training in London, Florence, and New York across classic scissorcraft and modern fade architecture.",
      icon: Award,
    },
    {
      title: "PERSONALIZED",
      subtitle: "Bespoke Consultations",
      desc: "No rush. Every appointment begins with an in-depth style consultation and ends with personalized styling product recommendations.",
      icon: Sparkles,
    },
    {
      title: "CONVENIENCE",
      subtitle: "Seamless Connectivity",
      desc: "Book online in 30 seconds, consult our 24/7 AI grooming assistant, or connect directly with our concierge team via WhatsApp.",
      icon: Smartphone,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-brand-bg relative border-b border-brand-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="THE ATELIER STANDARD"
          title="WHY CHOOSE US"
          description="We uphold traditional barbering values while integrating modern precision and seamless digital convenience."
          align="center"
        />

        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group bg-white border border-brand-border hover:border-brand-teal p-8 flex flex-col justify-between transition-all duration-300 shadow-subtle hover:shadow-card"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-brand-bg flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-300 mb-6">
                    <Icon className="w-5 h-5" />
                  </div>

                  <span className="text-[10px] text-brand-teal uppercase tracking-[0.2em] font-semibold block mb-1">
                    {item.subtitle}
                  </span>

                  <h3 className="font-serif text-2xl font-medium text-brand-dark mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center gap-1.5 text-xs text-brand-teal font-medium">
                  <Check className="w-3.5 h-3.5" />
                  <span>Guaranteed Excellence</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
