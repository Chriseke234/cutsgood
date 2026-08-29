'use client';

import React, { useState } from 'react';
import { PRODUCTS, BUSINESS_INFO } from '../../lib/data';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ProductCard } from '../../components/ui/ProductCard';
import { ShoppingBag, Sparkles, ShieldCheck } from 'lucide-react';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Hair Care', 'Beard Care', 'Shaving', 'Grooming Tools', 'Gift Sets'];

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            THE GROOMING APOTHECARY
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Small-Batch Formulations & Tools
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Handcrafted with organic botanicals, volcanic bentonite clay, and therapeutic cedarwood. Paraben-free and cruelty-free.
          </p>

          {/* Category Filters */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-dark text-white shadow-sm'
                    : 'bg-brand-bg text-neutral-600 hover:text-brand-dark border border-brand-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
