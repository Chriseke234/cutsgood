'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { Product } from '../../lib/types';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white border border-brand-border hover:border-brand-teal transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-subtle hover:shadow-card">
      {/* Product Image */}
      <div className="relative aspect-square w-full bg-neutral-100 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-brand-dark text-brand-gold text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1">
            Atelier Reserve
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-neutral-600 mb-1.5">
            <span className="uppercase tracking-widest text-[10px] font-medium text-brand-teal">
              {product.category}
            </span>
            <span className="font-mono text-[11px]">{product.volume}</span>
          </div>

          <Link href={`/shop/${product.slug}`}>
            <h3 className="font-serif text-lg font-medium text-brand-dark group-hover:text-brand-teal transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 text-xs text-neutral-600 font-light line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          <div className="mt-3 flex items-center gap-1 text-xs">
            <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
            <span className="font-semibold text-brand-dark">{product.rating}</span>
            <span className="text-neutral-600 text-[11px]">({product.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-brand-dark">${product.price}</span>

          <button
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.name} to bag`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand-dark text-white hover:bg-brand-teal text-[11px] font-medium tracking-wider uppercase transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
