'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, Sparkles, ChevronDown, Scissors, BookOpen, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAiDropdownOpen, setIsAiDropdownOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  const aiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const moreTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAiMouseEnter = () => {
    if (aiTimeoutRef.current) clearTimeout(aiTimeoutRef.current);
    setIsAiDropdownOpen(true);
  };

  const handleAiMouseLeave = () => {
    aiTimeoutRef.current = setTimeout(() => {
      setIsAiDropdownOpen(false);
    }, 150);
  };

  const handleMoreMouseEnter = () => {
    if (moreTimeoutRef.current) clearTimeout(moreTimeoutRef.current);
    setIsMoreDropdownOpen(true);
  };

  const handleMoreMouseLeave = () => {
    moreTimeoutRef.current = setTimeout(() => {
      setIsMoreDropdownOpen(false);
    }, 150);
  };

  const isLeftActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isAiActive = pathname.startsWith('/ai-assistant') || pathname.startsWith('/style-recommendation');
  const isMoreActive = pathname.startsWith('/blog') || pathname.startsWith('/shop') || pathname.startsWith('/faq');

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.04)] border-b border-brand-border/80 py-3.5'
            : 'bg-white border-b border-brand-border py-5'
        }`}
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Symmetrical Navigation (1024px+) */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-8 xl:gap-12">
            {/* Left Nav: 3 Essential Core Links */}
            <nav className="flex items-center space-x-8 xl:space-x-10" aria-label="Main Left Navigation">
              <Link
                href="/services"
                className={`text-[12px] font-medium tracking-[0.22em] uppercase transition-colors relative py-1.5 ${
                  isLeftActive('/services')
                    ? 'text-brand-teal font-semibold'
                    : 'text-brand-dark hover:text-brand-teal'
                }`}
              >
                Services
                {isLeftActive('/services') && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-teal" />
                )}
              </Link>

              <Link
                href="/barbers"
                className={`text-[12px] font-medium tracking-[0.22em] uppercase transition-colors relative py-1.5 ${
                  isLeftActive('/barbers')
                    ? 'text-brand-teal font-semibold'
                    : 'text-brand-dark hover:text-brand-teal'
                }`}
              >
                Barbers
                {isLeftActive('/barbers') && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-teal" />
                )}
              </Link>

              <Link
                href="/about"
                className={`text-[12px] font-medium tracking-[0.22em] uppercase transition-colors relative py-1.5 ${
                  isLeftActive('/about')
                    ? 'text-brand-teal font-semibold'
                    : 'text-brand-dark hover:text-brand-teal'
                }`}
              >
                About
                {isLeftActive('/about') && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-teal" />
                )}
              </Link>
            </nav>

            {/* Centered Brand Logo */}
            <div className="text-center px-4">
              <Link href="/" className="inline-flex flex-col items-center group">
                <span className="font-serif text-2xl xl:text-3xl font-bold tracking-[0.16em] text-brand-dark transition-colors group-hover:text-brand-teal">
                  ATELIER
                </span>
                <span className="text-[9px] tracking-[0.38em] text-brand-muted uppercase font-sans font-medium -mt-1 group-hover:text-brand-dark">
                  CUTSGOOD • GROOMING
                </span>
              </Link>
            </div>

            {/* Right Nav & Action Cluster */}
            <div className="flex items-center justify-end space-x-7 xl:space-x-9">
              <nav className="flex items-center space-x-7 xl:space-x-8" aria-label="Main Right Navigation">
                {/* Concierge Streamlined Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={handleAiMouseEnter}
                  onMouseLeave={handleAiMouseLeave}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setIsAiDropdownOpen(false);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setIsAiDropdownOpen((prev) => !prev)}
                    aria-expanded={isAiDropdownOpen}
                    aria-haspopup="true"
                    className={`text-[12px] font-medium tracking-[0.22em] uppercase transition-colors flex items-center gap-1.5 py-1.5 ${
                      isAiActive
                        ? 'text-brand-teal font-semibold'
                        : 'text-brand-dark hover:text-brand-teal'
                    }`}
                  >
                    <span>Concierge</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
                        isAiDropdownOpen ? 'rotate-180 text-brand-teal' : ''
                      }`}
                    />
                  </button>

                  {/* Concierge Dropdown Menu */}
                  {isAiDropdownOpen && (
                    <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-brand-border shadow-dropdown p-3 space-y-1 animate-fade-in">
                      <Link
                        href="/ai-assistant"
                        onClick={() => setIsAiDropdownOpen(false)}
                        className="p-3 rounded hover:bg-brand-bg flex items-start gap-3 group transition-colors"
                      >
                        <div className="w-8 h-8 rounded bg-brand-teal/10 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white shrink-0 transition-colors">
                          <MessageCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-brand-dark group-hover:text-brand-teal transition-colors">
                            Studio Concierge
                          </h4>
                          <p className="text-[11px] text-neutral-600 font-light leading-snug mt-0.5">
                            24/7 personal grooming guidance
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/style-recommendation"
                        onClick={() => setIsAiDropdownOpen(false)}
                        className="p-3 rounded hover:bg-brand-bg flex items-start gap-3 group transition-colors"
                      >
                        <div className="w-8 h-8 rounded bg-brand-teal/10 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white shrink-0 transition-colors">
                          <Scissors className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-brand-dark group-hover:text-brand-teal transition-colors">
                            Style Consultation
                          </h4>
                          <p className="text-[11px] text-neutral-600 font-light leading-snug mt-0.5">
                            Tailored haircut &amp; barber quiz
                          </p>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Explore Dropdown (Journal, Apothecary Shop, FAQ) */}
                <div
                  className="relative"
                  onMouseEnter={handleMoreMouseEnter}
                  onMouseLeave={handleMoreMouseLeave}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setIsMoreDropdownOpen(false);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setIsMoreDropdownOpen((prev) => !prev)}
                    aria-expanded={isMoreDropdownOpen}
                    aria-haspopup="true"
                    className={`text-[12px] font-medium tracking-[0.22em] uppercase transition-colors flex items-center gap-1.5 py-1.5 ${
                      isMoreActive
                        ? 'text-brand-teal font-semibold'
                        : 'text-brand-dark hover:text-brand-teal'
                    }`}
                  >
                    <span>Explore</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
                        isMoreDropdownOpen ? 'rotate-180 text-brand-teal' : ''
                      }`}
                    />
                  </button>

                  {isMoreDropdownOpen && (
                    <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-brand-border shadow-dropdown p-2 space-y-1 animate-fade-in">
                      <Link
                        href="/shop"
                        onClick={() => setIsMoreDropdownOpen(false)}
                        className="p-2.5 rounded hover:bg-brand-bg flex items-center justify-between group transition-colors"
                      >
                        <span className="text-xs font-medium text-brand-dark group-hover:text-brand-teal">
                          Apothecary Shop
                        </span>
                        <span className="text-[10px] text-brand-teal font-mono uppercase tracking-wider">
                          Products
                        </span>
                      </Link>

                      <Link
                        href="/blog"
                        onClick={() => setIsMoreDropdownOpen(false)}
                        className="p-2.5 rounded hover:bg-brand-bg flex items-center justify-between group transition-colors"
                      >
                        <span className="text-xs font-medium text-brand-dark group-hover:text-brand-teal">
                          Grooming Journal
                        </span>
                        <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">
                          Articles
                        </span>
                      </Link>

                      <Link
                        href="/faq"
                        onClick={() => setIsMoreDropdownOpen(false)}
                        className="p-2.5 rounded hover:bg-brand-bg flex items-center justify-between group transition-colors"
                      >
                        <span className="text-xs font-medium text-brand-dark group-hover:text-brand-teal">
                          Client FAQ
                        </span>
                        <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider">
                          Help
                        </span>
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  href="/contact"
                  className={`text-[12px] font-medium tracking-[0.22em] uppercase transition-colors relative py-1.5 ${
                    isLeftActive('/contact')
                      ? 'text-brand-teal font-semibold'
                      : 'text-brand-dark hover:text-brand-teal'
                  }`}
                >
                  Contact
                  {isLeftActive('/contact') && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-teal" />
                  )}
                </Link>
              </nav>

              {/* Cart Drawer Trigger */}
              <button
                onClick={openCart}
                aria-label="Open Shopping Bag"
                className="relative p-2 text-brand-dark hover:text-brand-teal transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-teal text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Book Now Primary Button */}
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-brand-dark text-white hover:bg-brand-teal text-[11px] xl:text-[12px] font-medium tracking-[0.22em] uppercase transition-all duration-200 shadow-sm border border-brand-dark hover:border-brand-teal"
              >
                BOOK NOW
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet Header (<1024px) */}
          <div className="flex lg:hidden items-center justify-between">
            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2 text-brand-dark hover:text-brand-teal transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Mobile Centered Logo */}
            <Link href="/" className="inline-flex flex-col items-center text-center">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-brand-dark">
                ATELIER
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.32em] text-brand-muted uppercase font-sans font-medium -mt-1">
                CUTSGOOD
              </span>
            </Link>

            {/* Mobile Actions: Cart & Quick Book */}
            <div className="flex items-center space-x-2">
              <button
                onClick={openCart}
                aria-label="Open Cart"
                className="relative p-2 text-brand-dark hover:text-brand-teal"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-brand-teal text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <Link
                href="/book"
                className="hidden sm:inline-flex items-center px-3.5 py-1.5 bg-brand-dark text-white text-[10px] font-semibold tracking-[0.15em] uppercase hover:bg-brand-teal transition-colors"
              >
                BOOK
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activePath={pathname}
      />
    </>
  );
}
