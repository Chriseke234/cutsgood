'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Check, ArrowRight, ArrowLeft, RefreshCw, Scissors, User, ShoppingBag, MessageCircle, Calendar } from 'lucide-react';
import { QUIZ_QUESTIONS, computeStyleRecommendation } from '../../lib/ai/styleEngine';
import { StyleQuizAnswers, StyleRecommendation } from '../../lib/types';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../lib/data';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export default function StyleRecommendationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<StyleQuizAnswers>>({});
  const [result, setResult] = useState<StyleRecommendation | null>(null);
  const { addToCart } = useCart();

  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (fieldId: string, optionId: string) => {
    const updated = { ...answers, [fieldId]: optionId };
    setAnswers(updated);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Calculate result
      const recommendation = computeStyleRecommendation(updated);
      setResult(recommendation);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentStep(0);
    setResult(null);
  };

  const matchedProduct = result ? PRODUCTS.find((p) => p.id === result.recommendedProductId) : null;

  const whatsappShareUrl = result
    ? generateWhatsAppInquiryUrl({
        customMessage: `Hi Atelier CutsGood, I completed your AI Style Consultation and received the "${result.title}" recommendation. I would like to book an appointment with ${result.recommendedBarberName} to discuss this cut.`,
      })
    : '#';

  return (
    <div className="bg-brand-bg min-h-screen py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white border border-brand-border text-brand-teal text-xs font-semibold tracking-[0.2em] uppercase mb-3 shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>BESPOKE CONSULTATION</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-brand-dark tracking-tight leading-tight">
            AI Style Recommendation Engine
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light max-w-xl mx-auto">
            Discover haircut silhouettes, grooming rituals, and master craftsmen tailored to your routine.
          </p>
        </div>

        {!result ? (
          /* Step-by-Step Question Wizard */
          <div className="bg-white border border-brand-border shadow-card p-6 sm:p-10 relative">
            {/* Progress Header */}
            <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-8">
              <span className="text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                Question {currentStep + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <div className="flex items-center gap-1.5">
                {QUIZ_QUESTIONS.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 transition-all duration-300 ${
                      idx === currentStep
                        ? 'w-8 bg-brand-teal'
                        : idx < currentStep
                        ? 'w-4 bg-brand-dark'
                        : 'w-2 bg-brand-border'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question Title */}
            <div className="mb-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-brand-dark">
                {currentQuestion.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 font-light">
                {currentQuestion.subtitle}
              </p>
            </div>

            {/* Options List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt) => {
                const isSelected = (answers as any)[currentQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                    className={`text-left p-5 border transition-all duration-200 flex flex-col justify-between group ${
                      isSelected
                        ? 'border-brand-teal bg-brand-teal/5 shadow-sm'
                        : 'border-brand-border bg-white hover:border-brand-teal hover:shadow-subtle'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-serif text-lg font-medium text-brand-dark group-hover:text-brand-teal transition-colors">
                          {opt.label}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-brand-teal" />}
                      </div>
                      <p className="text-xs text-neutral-600 font-light leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation back */}
            {currentStep > 0 && (
              <div className="mt-8 pt-6 border-t border-brand-border flex items-center justify-between">
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Step</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Result Presentation Card */
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white border border-brand-border shadow-card p-6 sm:p-10 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-6 mb-8">
                <div>
                  <span className="text-[10px] text-brand-teal uppercase tracking-[0.25em] font-semibold block">
                    RECOMMENDED HAIRCUT & SILHOUETTE
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-dark mt-1">
                    {result.title}
                  </h2>
                  <p className="mt-1 text-sm text-brand-teal font-medium italic font-serif">
                    {result.headline}
                  </p>
                </div>

                <button
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-bg text-brand-dark hover:bg-brand-dark hover:text-white border border-brand-border text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Result Image */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 border border-brand-border shadow-md">
                    <Image
                      src={result.imageUrl}
                      alt={result.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-4 p-4 bg-brand-bg border border-brand-border text-xs">
                    <span className="font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Ideal Face Shapes:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.suitableForFaceShapes.map((shape) => (
                        <span key={shape} className="px-2.5 py-0.5 bg-white border border-brand-border text-neutral-700">
                          {shape}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Result Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-brand-dark mb-2">
                      Why This Cut Works For You
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      {result.description}
                    </p>
                  </div>

                  {/* Characteristics */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
                      Key Technical Characteristics:
                    </h4>
                    {result.characteristics.map((c, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700">
                        <div className="w-4 h-4 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-brand-teal" />
                        </div>
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>

                  {/* Styling Tips */}
                  <div className="p-4 bg-brand-bg border border-brand-border space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
                      Atelier Styling Ritual:
                    </h4>
                    {result.stylingTips.map((tip, idx) => (
                      <p key={idx} className="text-xs text-neutral-600 font-light flex items-start gap-2">
                        <span className="font-mono text-brand-teal font-semibold shrink-0">{idx + 1}.</span>
                        <span>{tip}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Matched Barber & Product Strip */}
              <div className="mt-10 pt-8 border-t border-brand-border grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Barber Match */}
                <div className="p-5 bg-white border border-brand-border flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-brand-teal uppercase tracking-wider font-semibold block">
                      Recommended Craftsman
                    </span>
                    <h4 className="font-serif text-base font-semibold text-brand-dark mt-0.5">
                      {result.recommendedBarberName}
                    </h4>
                    <span className="text-xs text-neutral-600">Specializes in this silhouette</span>
                  </div>
                  <Link
                    href={`/book?barber=${result.recommendedBarberId}&service=${result.recommendedServiceId}`}
                    className="px-4 py-2 bg-brand-dark text-white hover:bg-brand-teal text-[11px] font-semibold uppercase tracking-wider transition-colors shrink-0"
                  >
                    Book Chair
                  </Link>
                </div>

                {/* Product Match */}
                {matchedProduct && (
                  <div className="p-5 bg-white border border-brand-border flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] text-brand-teal uppercase tracking-wider font-semibold block">
                        Apothecary Recommendation
                      </span>
                      <h4 className="font-serif text-base font-semibold text-brand-dark mt-0.5">
                        {matchedProduct.name}
                      </h4>
                      <span className="text-xs text-neutral-600 font-mono">${matchedProduct.price}</span>
                    </div>
                    <button
                      onClick={() => addToCart(matchedProduct, 1)}
                      className="px-4 py-2 bg-brand-teal text-white hover:bg-brand-teal-hover text-[11px] font-semibold uppercase tracking-wider transition-colors shrink-0 flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-brand-border flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/book?service=${result.recommendedServiceId}&barber=${result.recommendedBarberId}`}
                  className="flex-1 py-4 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK THIS RECOMMENDED CUT</span>
                </Link>

                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 px-6 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>DISCUSS WITH BARBER ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
