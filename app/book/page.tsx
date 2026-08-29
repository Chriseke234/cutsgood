'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SERVICES, BARBERS, BUSINESS_INFO } from '../../lib/data';
import { submitAppointment } from '../../lib/supabase';
import { generateWhatsAppBookingUrl } from '../../lib/whatsapp';
import {
  Scissors,
  User,
  Calendar as CalendarIcon,
  Clock,
  Check,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

function BookingFlow() {
  const searchParams = useSearchParams();
  const initialServiceId = searchParams.get('service') || SERVICES[0].id;
  const initialBarberId = searchParams.get('barber') || 'any';

  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId);
  const [selectedBarberId, setSelectedBarberId] = useState(initialBarberId);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationData, setConfirmationData] = useState<{ id: string; message: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Generate the next 14 available dates
  const availableDates: { dateStr: string; displayDay: string; displayDate: string }[] = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = d.getDate();
    const dateStr = d.toISOString().split('T')[0];
    availableDates.push({
      dateStr,
      displayDay: dayName,
      displayDate: `${monthName} ${dayNum}`,
    });
  }

  // Set default date
  useEffect(() => {
    if (!selectedDate && availableDates.length > 0) {
      setSelectedDate(availableDates[0].dateStr);
    }
  }, [availableDates, selectedDate]);

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:30 PM',
    '02:30 PM',
    '03:30 PM',
    '04:30 PM',
    '05:30 PM',
    '06:30 PM',
  ];

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const selectedBarber =
    selectedBarberId === 'any'
      ? { name: 'Any Available Master Barber', id: 'any', title: 'First Available Chair' }
      : BARBERS.find((b) => b.id === selectedBarberId) || { name: 'Any Master Barber', id: 'any', title: '' };

  const whatsappUrl = generateWhatsAppBookingUrl({
    serviceName: selectedService.name,
    barberName: selectedBarber.name,
    date: selectedDate,
    time: selectedTime || 'Morning / Afternoon',
    customerName,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail || !selectedDate || !selectedTime) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await submitAppointment({
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        barberId: selectedBarberId,
        barberName: selectedBarber.name,
        date: selectedDate,
        time: selectedTime,
        customerName,
        customerPhone,
        customerEmail,
        notes,
      });

      if (res.success) {
        setConfirmationData({
          id: res.id || 'REQ-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
          message: res.message,
        });
        setStep(6);
      } else {
        setErrorMsg(res.message);
      }
    } catch {
      setErrorMsg('We could not record your request. Please try again or book directly via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-brand-bg min-h-screen py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            RESERVATION PORTAL
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-brand-dark tracking-tight leading-tight">
            Book Your Next Appointment
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light max-w-xl mx-auto">
            Experience unhurried master grooming. Follow the simple steps below or reserve directly via WhatsApp.
          </p>
        </div>

        {/* Multi-Step Flow Container */}
        <div className="bg-white border border-brand-border shadow-card overflow-hidden">
          {/* Step Progress Indicators */}
          <div className="bg-brand-dark text-white p-4 sm:p-6 border-b border-white/10">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              {[
                { num: 1, label: 'Service' },
                { num: 2, label: 'Barber' },
                { num: 3, label: 'Date & Time' },
                { num: 4, label: 'Details' },
                { num: 5, label: 'Review' },
              ].map((s) => (
                <div key={s.num} className="flex flex-col items-center">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-colors ${
                      step === s.num
                        ? 'bg-brand-teal text-white'
                        : step > s.num
                        ? 'bg-white/20 text-white'
                        : 'bg-white/5 text-neutral-300'
                    }`}
                  >
                    {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </div>
                  <span className="text-[10px] sm:text-xs text-neutral-300 mt-1 uppercase tracking-wider hidden sm:block">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {/* STEP 1: CHOOSE SERVICE */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-brand-dark">
                    Step 1: Choose Your Grooming Ritual
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                    Select the service you wish to experience.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedServiceId(s.id)}
                      className={`text-left p-5 border transition-all flex flex-col justify-between ${
                        selectedServiceId === s.id
                          ? 'border-brand-teal bg-brand-teal/5 shadow-sm'
                          : 'border-brand-border bg-white hover:border-brand-teal hover:shadow-subtle'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-serif text-lg font-medium text-brand-dark">{s.name}</h4>
                          <span className="font-serif text-lg font-bold text-brand-dark">${s.price}</span>
                        </div>
                        <p className="text-xs text-neutral-600 font-light line-clamp-2 leading-relaxed">
                          {s.shortDescription}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs text-neutral-600">
                        <span className="flex items-center gap-1 font-mono">
                          <Clock className="w-3 h-3 text-brand-teal" /> {s.durationMinutes} mins
                        </span>
                        {selectedServiceId === s.id && (
                          <span className="text-brand-teal font-semibold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Selected
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                  <div />
                  <button
                    onClick={() => setStep(2)}
                    className="px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center gap-2"
                  >
                    <span>NEXT: CHOOSE BARBER</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: CHOOSE BARBER */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-brand-dark">
                    Step 2: Choose Your Master Craftsman
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                    Select a preferred barber or choose first available chair.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Any Available */}
                  <button
                    onClick={() => setSelectedBarberId('any')}
                    className={`text-left p-5 border transition-all flex flex-col justify-between ${
                      selectedBarberId === 'any'
                        ? 'border-brand-teal bg-brand-teal/5 shadow-sm'
                        : 'border-brand-border bg-white hover:border-brand-teal'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-serif text-lg font-medium text-brand-dark">
                          First Available Master Barber
                        </h4>
                        {selectedBarberId === 'any' && <Check className="w-4 h-4 text-brand-teal" />}
                      </div>
                      <p className="text-xs text-neutral-600 font-light">
                        Allows maximum flexibility across our master team.
                      </p>
                    </div>
                  </button>

                  {/* Specific Barbers */}
                  {BARBERS.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setSelectedBarberId(b.id)}
                      className={`text-left p-5 border transition-all flex flex-col justify-between ${
                        selectedBarberId === b.id
                          ? 'border-brand-teal bg-brand-teal/5 shadow-sm'
                          : 'border-brand-border bg-white hover:border-brand-teal'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-serif text-lg font-medium text-brand-dark">{b.name}</h4>
                          {selectedBarberId === b.id && <Check className="w-4 h-4 text-brand-teal" />}
                        </div>
                        <span className="text-[10px] text-brand-teal uppercase font-semibold block mb-1">
                          {b.title}
                        </span>
                        <p className="text-xs text-neutral-600 font-light">{b.specialty}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium uppercase tracking-wider"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center gap-2"
                  >
                    <span>NEXT: DATE & TIME</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CHOOSE DATE & TIME */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-brand-dark">
                    Step 3: Select Date & Time Slot
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                    Select a date within the next 14 days and your preferred arrival time.
                  </p>
                </div>

                {/* Date Slider */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-2">
                    Available Dates
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                    {availableDates.map((item) => (
                      <button
                        key={item.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(item.dateStr)}
                        className={`p-3 text-center border transition-all ${
                          selectedDate === item.dateStr
                            ? 'border-brand-teal bg-brand-teal text-white font-semibold'
                            : 'border-brand-border bg-white text-brand-dark hover:border-brand-teal'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider block opacity-80">{item.displayDay}</span>
                        <span className="text-xs font-mono mt-0.5 block">{item.displayDate}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-2">
                    Available Chair Times
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 text-center border transition-all text-xs font-mono ${
                          selectedTime === time
                            ? 'border-brand-teal bg-brand-teal text-white font-semibold'
                            : 'border-brand-border bg-white text-brand-dark hover:border-brand-teal'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                  <button
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium uppercase tracking-wider"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => {
                      if (!selectedTime) {
                        setErrorMsg('Please select a time slot.');
                        return;
                      }
                      setErrorMsg(null);
                      setStep(4);
                    }}
                    className="px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center gap-2"
                  >
                    <span>NEXT: YOUR DETAILS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: CUSTOMER DETAILS */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-brand-dark">
                    Step 4: Contact Information
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                    Enter your contact details so our concierge can send appointment confirmations.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Arthur Pendelton"
                      className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="arthur@domain.com"
                        className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-brand-dark block mb-1">
                      Special Requests / Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Preparing for a Saturday wedding, prefer minimal scissor thinning..."
                      className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-sm focus:outline-none focus:border-brand-teal text-brand-dark"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                  <button
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium uppercase tracking-wider"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => {
                      if (!customerName || !customerPhone || !customerEmail) {
                        setErrorMsg('Please fill in Name, Phone, and Email.');
                        return;
                      }
                      setErrorMsg(null);
                      setStep(5);
                    }}
                    className="px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center gap-2"
                  >
                    <span>NEXT: REVIEW APPOINTMENT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: REVIEW & SUBMIT */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-brand-dark">
                    Step 5: Review & Request Appointment
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                    Please review your booking details before sending your reservation request.
                  </p>
                </div>

                <div className="p-6 bg-brand-bg border border-brand-border space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-neutral-600 uppercase tracking-wider block">Service</span>
                      <span className="font-serif text-base font-semibold text-brand-dark mt-0.5 block">{selectedService.name}</span>
                      <span className="font-mono text-neutral-600">${selectedService.price} • {selectedService.durationMinutes}m</span>
                    </div>
                    <div>
                      <span className="text-neutral-600 uppercase tracking-wider block">Craftsman</span>
                      <span className="font-serif text-base font-semibold text-brand-dark mt-0.5 block">{selectedBarber.name}</span>
                    </div>
                    <div>
                      <span className="text-neutral-600 uppercase tracking-wider block">Date</span>
                      <span className="font-mono text-sm font-semibold text-brand-dark mt-0.5 block">{selectedDate}</span>
                    </div>
                    <div>
                      <span className="text-neutral-600 uppercase tracking-wider block">Time</span>
                      <span className="font-mono text-sm font-semibold text-brand-dark mt-0.5 block">{selectedTime}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-brand-border/60 text-xs space-y-1">
                    <p><span className="text-neutral-600 font-medium">Guest:</span> {customerName} ({customerPhone} • {customerEmail})</p>
                    {notes && <p><span className="text-neutral-600 font-medium">Notes:</span> {notes}</p>}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-brand-border">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 py-4 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-brand-teal" />
                        <span>RECORDING REQUEST...</span>
                      </>
                    ) : (
                      <>
                        <CalendarIcon className="w-4 h-4" />
                        <span>REQUEST APPOINTMENT</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 px-6 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>BOOK VIA WHATSAPP INSTEAD</span>
                  </a>
                </div>
              </div>
            )}

            {/* STEP 6: CONFIRMATION STATE */}
            {step === 6 && confirmationData && (
              <div className="py-8 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs font-mono font-semibold text-brand-teal uppercase tracking-widest block mb-1">
                    REQUEST CODE: {confirmationData.id}
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-brand-dark">
                    Appointment Request Received
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light max-w-md mx-auto leading-relaxed">
                    {confirmationData.message} We have dispatched your request for {selectedService.name} on {selectedDate} at {selectedTime}.
                  </p>
                </div>

                <div className="p-6 bg-brand-bg border border-brand-border max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Service:</span>
                    <span className="font-medium text-brand-dark">{selectedService.name} (${selectedService.price})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Barber:</span>
                    <span className="font-medium text-brand-dark">{selectedBarber.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Date & Time:</span>
                    <span className="font-medium text-brand-dark">{selectedDate} @ {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Guest:</span>
                    <span className="font-medium text-brand-dark">{customerName}</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-wider uppercase transition-colors flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm Directly on WhatsApp</span>
                  </a>

                  <Link
                    href="/"
                    className="px-6 py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-neutral-600">Loading booking portal...</div>}>
      <BookingFlow />
    </Suspense>
  );
}
