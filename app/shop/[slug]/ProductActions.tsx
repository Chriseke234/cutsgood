'use client';

import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, MessageCircle } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';

interface ProductActionsProps {
  product: Product;
  whatsappUrl: string;
}

export default function ProductActions({ product, whatsappUrl }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  return (
    <div className="space-y-4 pt-4 border-t border-brand-border">
      <div className="flex items-center gap-4">
        <div className="flex items-center border border-brand-border bg-white">
          <button
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="p-3 hover:bg-brand-bg text-neutral-600 transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-4 text-sm font-mono font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity((prev) => prev + 1)}
            className="p-3 hover:bg-brand-bg text-neutral-600 transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => addToCart(product, quantity)}
          className="flex-1 py-3.5 px-6 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ADD TO APOTHECARY BAG</span>
        </button>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-3 bg-[#25D366] text-white hover:bg-[#1EBE5D] text-xs font-semibold tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-2 text-center"
      >
        <MessageCircle className="w-4 h-4" />
        <span>INQUIRE / ORDER VIA WHATSAPP</span>
      </a>
    </div>
  );
}
