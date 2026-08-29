'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, X, Send, Bot, User, MessageCircle, Calendar, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../../lib/types';
import { generateSmartAssistantResponse } from '../../lib/ai/assistant';
import { BUSINESS_INFO } from '../../lib/data';

export function FloatingAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      timestamp: 'Now',
      text: `Good day. I am your Atelier CutsGood grooming concierge. How may I assist with your haircut selection, service inquiry, or appointment scheduling today?`,
      suggestions: [
        'How much is a Haircut & Beard Trim?',
        'What haircut should I get for an event?',
        'Who are your master barbers?',
        'What are your studio opening hours?',
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (userText?: string) => {
    const textToSend = (userText || input).trim();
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
      // Call server API route with fallback to client smart engine
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history: messages }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.reply]);
      } else {
        // Fallback to local engine
        const fallbackReply = generateSmartAssistantResponse(textToSend, messages);
        setMessages((prev) => [...prev, fallbackReply]);
      }
    } catch (err) {
      // Fallback
      const fallbackReply = generateSmartAssistantResponse(textToSend, messages);
      setMessages((prev) => [...prev, fallbackReply]);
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

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        timestamp: 'Now',
        text: `How may I assist with your grooming rituals, styling questions, or appointments today?`,
        suggestions: [
          'How much is a Haircut & Beard Trim?',
          'What haircut should I get for an event?',
          'Who are your master barbers?',
        ],
      },
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Grooming Assistant"
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 group flex items-center gap-2.5 px-4 py-3 bg-brand-dark text-white rounded-full shadow-2xl border border-brand-teal/40 hover:bg-brand-teal transition-all duration-300 transform hover:scale-105"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-brand-gold animate-pulse-subtle" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-teal rounded-full animate-ping" />
          </div>
          <span className="text-xs font-semibold tracking-[0.15em] uppercase pr-1 hidden sm:inline">
            ASK ASSISTANT
          </span>
        </button>
      )}

      {/* Modern Chat Drawer Modal */}
      {isOpen && (
        <div
          className="fixed bottom-0 sm:bottom-6 right-0 sm:right-6 z-50 w-full sm:w-[420px] h-[92vh] sm:h-[600px] max-h-[95vh] bg-white border border-brand-border sm:rounded-lg shadow-2xl flex flex-col overflow-hidden animate-fade-in"
          role="dialog"
          aria-label="AI Grooming Assistant Chat"
        >
          {/* Header */}
          <div className="p-4 bg-brand-dark text-white border-b border-brand-teal/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-teal/20 border border-brand-teal flex items-center justify-center text-brand-gold">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-semibold tracking-wide text-white flex items-center gap-2">
                  <span>AI Grooming Concierge</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </h3>
                <p className="text-[10px] text-neutral-300 font-light font-sans">
                  {BUSINESS_INFO.name} • 24/7 Assistance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Restart conversation"
                className="p-1.5 text-neutral-300 hover:text-white transition-colors rounded"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close Assistant"
                className="p-1.5 text-neutral-300 hover:text-white transition-colors rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FAF9F7]">
            {messages.map((msg) => {
              const isAssistant = msg.sender === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 rounded-lg text-xs leading-relaxed ${
                      isAssistant
                        ? 'bg-white text-brand-dark border border-brand-border shadow-sm'
                        : 'bg-brand-teal text-white'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Action buttons embedded in message */}
                    {isAssistant && msg.actionLink && (
                      <div className="mt-3 pt-2.5 border-t border-brand-border/60 flex items-center gap-2">
                        {msg.actionType === 'whatsapp' ? (
                          <a
                            href={msg.actionLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-[10px] font-semibold tracking-wider uppercase rounded-sm transition-colors"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>{msg.actionText || 'Chat on WhatsApp'}</span>
                          </a>
                        ) : (
                          <Link
                            href={msg.actionLink}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-dark text-white hover:bg-brand-teal text-[10px] font-semibold tracking-wider uppercase rounded-sm transition-colors"
                          >
                            <Calendar className="w-3 h-3" />
                            <span>{msg.actionText || 'Proceed'}</span>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="text-[9px] text-neutral-600 mt-1 px-1 font-mono">
                    {msg.timestamp}
                  </span>

                  {/* Suggestion Chips */}
                  {isAssistant && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                      {msg.suggestions.map((suggestion, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleSend(suggestion)}
                          className="text-[10px] px-2.5 py-1 bg-white border border-brand-border hover:border-brand-teal hover:text-brand-teal text-brand-dark transition-colors rounded-full text-left"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-neutral-600 p-2 bg-white rounded border border-brand-border w-max">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-teal" />
                <span>Consulting salon facts...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Hand-off Strip */}
          <div className="px-4 py-2 bg-brand-bg border-t border-brand-border flex items-center justify-between text-[11px]">
            <span className="text-neutral-600 font-light">Prefer human service?</span>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Hi Atelier CutsGood, I would like to speak with a human barber.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-teal hover:underline font-medium flex items-center gap-1"
            >
              <MessageCircle className="w-3 h-3 text-[#25D366]" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t border-brand-border flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about haircuts, pricing, appointments..."
              className="flex-1 px-3 py-2 text-xs bg-brand-bg border border-brand-border rounded focus:outline-none focus:border-brand-teal text-brand-dark"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="p-2 bg-brand-dark text-white rounded hover:bg-brand-teal disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
