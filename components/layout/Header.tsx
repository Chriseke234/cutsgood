'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag, MessageSquare, Sparkles, Scissors, Calendar } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftNav = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    { name: 'SERVICES', href: '/services' },
    { name: 'BARBERS', href: '/barbers' },
  ];

  const rightNav = [
    { name: 'AI ASSISTANT', href: '/ai-assistant', highlight: true },
    { name: 'STYLE QUIZ', href: '/style-recommendation' },
    { name: 'JOURNAL', href: '/blog' },
    { name: 'SHOP', href: '/shop' },
    { name: 'CONTACT', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-all duration-300 ${
          isScrolled
            ? 'shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-b border-brand-border/60 py-3.5'
            : 'border-b border-brand-border py-4 lg:py-5'
        }`}
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Navigation (1024px+) */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-6">
            {/* Left Nav Links */}
            <nav className="flex items-center space-x-7 xl:space-x-9" aria-label="Main Left Navigation">
              {leftNav.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-[12px] xl:text-[13px] font-medium tracking-[0.18em] transition-colors relative py-1 ${
                    isActive(item.href)
                      ? 'text-brand-teal font-semibold'
                      : 'text-brand-dark hover:text-brand-teal'
                  }`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-teal" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Centered Brand Logo */}
            <div className="text-center px-4">
              <Link href="/" className="inline-flex flex-col items-center group">
                <span className="font-serif text-2xl xl:text-3xl font-bold tracking-[0.15em] text-brand-dark transition-colors group-hover:text-brand-teal">
                  ATELIER
                </span>
                <span className="text-[9px] xl:text-[10px] tracking-[0.35em] text-brand-muted uppercase font-sans font-medium -mt-1 group-hover:text-brand-dark">
                  CUTSGOOD • GROOMING
                </span>
              </Link>
            </div>

            {/* Right Nav Links + Actions */}
            <div className="flex items-center justify-end space-x-6 xl:space-x-8">
              <nav className="flex items-center space-x-6 xl:space-x-7" aria-label="Main Right Navigation">
                {rightNav.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-[12px] xl:text-[13px] font-medium tracking-[0.18em] transition-colors relative py-1 flex items-center gap-1.5 ${
                      isActive(item.href)
                        ? 'text-brand-teal font-semibold'
                        : item.highlight
                        ? 'text-brand-teal hover:text-brand-dark'
                        : 'text-brand-dark hover:text-brand-teal'
                    }`}
                  >
                    {item.highlight && <Sparkles className="w-3.5 h-3.5 text-brand-teal" />}
                    {item.name}
                    {isActive(item.href) && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-teal" />
                    )}
                  </Link>
                ))}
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

              {/* Book Now Primary CTA */}
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-brand-dark text-white hover:bg-brand-teal text-[11px] xl:text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-200 border border-brand-dark hover:border-brand-teal shadow-sm"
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
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.12em] text-brand-dark">
                ATELIER
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.3em] text-brand-muted uppercase font-sans font-medium -mt-1">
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
