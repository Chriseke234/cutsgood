'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Send, MessageCircle, Calendar, RefreshCw, Scissors, Bot, User, Loader2, ArrowRight } from 'lucide-react';
import { ChatMessage } from '../../lib/types';
import { generateSmartAssistantResponse } from '../../lib/ai/assistant';
import { BUSINESS_INFO } from '../../lib/data';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-page',
      sender: 'assistant',
      timestamp: 'Now',
      text: `Welcome to the Atelier CutsGood AI Concierge. I have complete knowledge of our scissor rituals, beard treatments, apothecary products, and master barber schedules. What questions may I answer for you?`,
      suggestions: [
        'What haircut should I get?',
        'Which service is best for my beard?',
        'How often should I book a haircut?',
        'What is included in the VIP service?',
        'Who cuts modern textured crops?',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = (customPrompt || input).trim();
    if (!textToSend || loading) return;

    const userMsg: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history: messages }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.reply]);
      } else {
        const fallback = generateSmartAssistantResponse(textToSend, messages);
        setMessages((prev) => [...prev, fallback]);
      }
    } catch {
      const fallback = generateSmartAssistantResponse(textToSend, messages);
      setMessages((prev) => [...prev, fallback]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome-page-reset',
        sender: 'assistant',
        timestamp: 'Now',
        text: `How can I help you with your haircut choice, service pricing, or appointment planning?`,
        suggestions: [
          'What haircut should I get?',
          'Which service is best for my beard?',
          'What is included in the VIP service?',
        ],
      },
    ]);
  };

  const whatsappUrl = generateWhatsAppInquiryUrl({
    topic: 'ai-handoff',
    customMessage: 'Hi Atelier CutsGood, I was chatting with your AI assistant and would like to speak directly with the concierge.',
  });

  return (
    <div className="bg-brand-bg min-h-[calc(100vh-80px)] py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white border border-brand-border text-brand-teal text-xs font-semibold tracking-[0.2em] uppercase mb-3 shadow-subtle">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>INTELLIGENT CONCIERGE</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-brand-dark tracking-tight leading-tight">
            Your Personal Grooming Assistant
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 font-light max-w-xl mx-auto">
            Ask about haircut styles, beard sculpting, apothecary products, or appointment availability.
          </p>
        </div>

        {/* Conversational Interface Container */}
        <div className="bg-white border border-brand-border shadow-card flex flex-col h-[650px] overflow-hidden">
          {/* Top Bar */}
          <div className="p-4 bg-brand-dark text-white border-b border-brand-teal/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-teal/20 border border-brand-teal flex items-center justify-center text-brand-gold">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-semibold tracking-wide text-white">
                  Atelier CutsGood Concierge
                </h3>
                <p className="text-[10px] text-neutral-300 font-light">
                  Grounded in real studio knowledge & master barber rules
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetChat}
                className="p-1.5 text-neutral-300 hover:text-white transition-colors"
                title="Restart chat"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FBFBFA]">
            {messages.map((msg) => {
              const isAssistant = msg.sender === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-lg text-xs sm:text-sm leading-relaxed ${
                      isAssistant
                        ? 'bg-white text-brand-dark border border-brand-border shadow-sm'
                        : 'bg-brand-teal text-white'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Action button inside message */}
                    {isAssistant && msg.actionLink && (
                      <div className="mt-3.5 pt-3 border-t border-brand-border/60 flex items-center gap-2">
                        {msg.actionType === 'whatsapp' ? (
                          <a
                            href={msg.actionLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-wider uppercase transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>{msg.actionText || 'Chat on WhatsApp'}</span>
                          </a>
                        ) : (
                          <Link
                            href={msg.actionLink}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-wider uppercase transition-colors"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{msg.actionText || 'Schedule Appointment'}</span>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-neutral-600 mt-1 font-mono">
                    {msg.timestamp}
                  </span>

                  {/* Suggestion Chips */}
                  {isAssistant && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2 max-w-[90%]">
                      {msg.suggestions.map((s, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(s)}
                          className="text-xs px-3 py-1.5 bg-white border border-brand-border hover:border-brand-teal hover:text-brand-teal text-brand-dark transition-colors text-left"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-neutral-600 p-3 bg-white border border-brand-border w-max">
                <Loader2 className="w-4 h-4 animate-spin text-brand-teal" />
                <span>Checking salon facts...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions Footer & Input */}
          <div className="p-4 bg-white border-t border-brand-border space-y-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about haircuts, grooming tips, beard care, pricing..."
                className="flex-1 px-4 py-3 text-sm bg-brand-bg border border-brand-border focus:outline-none focus:border-brand-teal text-brand-dark"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="px-5 py-3 bg-brand-dark text-white hover:bg-brand-teal disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-600 pt-1">
              <div className="flex items-center gap-4">
                <Link href="/book" className="hover:text-brand-teal font-medium flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Book Appointment</span>
                </Link>
                <Link href="/style-recommendation" className="hover:text-brand-teal font-medium flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Style Quiz</span>
                </Link>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#25D366] hover:underline font-medium flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Human Handoff on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
