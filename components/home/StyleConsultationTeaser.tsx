import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, CheckCircle2, ArrowRight, HelpCircle, UserCheck } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export function StyleConsultationTeaser() {
  const steps = [
    {
      step: "01",
      title: "Share Your Style & Routine",
      desc: "Tell us if you lean classic, textured, or sharp, and how many minutes you spend styling each morning.",
    },
    {
      step: "02",
      title: "Analyze Hair & Density",
      desc: "Select your natural texture and growth cadence so we can calculate the ideal scissor or clipper balance.",
    },
    {
      step: "03",
      title: "Personalized Grooming Card",
      desc: "Receive customized haircut suggestions, matching master barber profile, and recommended styling formulas.",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-brand-bg relative border-b border-brand-border overflow-hidden">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interactive Preview Graphic */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-white border border-brand-border p-6 sm:p-8 shadow-card relative">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-brand-teal" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-dark">
                    AI Style Consultation
                  </span>
                </div>
                <span className="text-[10px] font-mono text-brand-teal uppercase px-2 py-0.5 bg-brand-bg font-semibold">
                  Personalized
                </span>
              </div>

              {/* Sample Recommendation Preview */}
              <div className="space-y-4">
                <div className="p-4 bg-brand-bg border border-brand-border">
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-brand-teal block">
                    Tailored Recommendation
                  </span>
                  <h4 className="font-serif text-lg font-medium text-brand-dark mt-1">
                    The Executive Low-Drop Taper
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1 font-light leading-relaxed">
                    Balanced scissor-over-comb top with soft tapered edges. Tailored for natural parting and 3-minute morning matte styling.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 border border-brand-border bg-white">
                    <span className="text-[10px] text-neutral-600 block uppercase tracking-wider">Matched Barber</span>
                    <span className="font-medium text-brand-dark">Marcus Williams</span>
                  </div>
                  <div className="p-3 border border-brand-border bg-white">
                    <span className="text-[10px] text-neutral-600 block uppercase tracking-wider">Apothecary Match</span>
                    <span className="font-medium text-brand-dark">Matte Clay Pomade</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/style-recommendation"
                    className="w-full py-3 bg-brand-teal text-white hover:bg-brand-teal-hover text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>TAKE 60-SECOND STYLE QUIZ</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy & Steps */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="text-left">
              <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-2.5 block">
                STYLE INTELLIGENCE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-brand-dark leading-tight">
                Not sure what style fits you?
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Let our AI grooming assistant help you find your next look. We provide thoughtful suggestions tailored to your routine and aesthetic preferences — for you to discuss with your barber.
              </p>
              <div className="w-12 h-[2px] bg-brand-dark mt-4 mb-8" />
            </div>

            {/* 3 Step Cards */}
            <div className="space-y-4">
              {steps.map((item) => (
                <div key={item.step} className="flex items-start gap-4 p-4 bg-white border border-brand-border">
                  <div className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-dark">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/style-recommendation"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200"
              >
                <span>GET MY STYLE RECOMMENDATION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
