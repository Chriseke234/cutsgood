'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { generateWhatsAppInquiryUrl } from '../../lib/whatsapp';

export function CartDrawer() {
  const { cart, isOpen, closeCart, removeFromCart, updateQuantity, totalItems, subtotal } = useCart();

  if (!isOpen) return null;

  const handleWhatsAppCheckout = () => {
    const itemsSummary = cart.map(i => `${i.product.name} (x${i.quantity}) - $${i.product.price * i.quantity}`).join(', ');
    const url = generateWhatsAppInquiryUrl({
      topic: 'product',
      customMessage: `Hi Atelier CutsGood, I would like to order the following apothecary items from your shop:\n- ${itemsSummary}\nTotal: $${subtotal}`,
    });
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-dark/70 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-teal" />
              <h3 className="font-serif text-lg font-medium text-brand-dark">
                Apothecary Bag ({totalItems})
              </h3>
            </div>
            <button
              onClick={closeCart}
              aria-label="Close Bag"
              className="p-1.5 text-neutral-600 hover:text-brand-dark transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 p-6 overflow-y-auto divide-y divide-brand-border/60">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-brand-bg flex items-center justify-center text-neutral-600 mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-lg font-medium text-brand-dark">Your bag is empty</h4>
                <p className="text-xs text-neutral-600 max-w-xs mx-auto font-light">
                  Explore our handcrafted botanical pomades, beard oils, and luxury shaving essentials.
                </p>
                <div className="pt-2">
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    <span>Browse Shop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.product.id} className="py-4 flex gap-4">
                  <div className="relative w-20 h-20 bg-neutral-100 shrink-0 border border-brand-border overflow-hidden">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-sm font-medium text-brand-dark line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-neutral-600 hover:text-rose-600 transition-colors p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[11px] text-neutral-600 block mt-0.5 font-mono">
                        ${item.product.price} each
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-brand-border">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1 hover:bg-brand-bg text-neutral-600 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-mono font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1 hover:bg-brand-bg text-neutral-600 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-serif text-sm font-semibold text-brand-dark">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="p-6 bg-brand-bg border-t border-brand-border space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600 uppercase tracking-wider text-xs">Subtotal</span>
                <span className="font-serif text-xl font-bold text-brand-dark">${subtotal}</span>
              </div>

              <p className="text-[11px] text-neutral-600 font-light">
                Shipping and local atelier pickup options calculated during order confirmation.
              </p>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-3.5 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <span>ORDER / RESERVE VIA WHATSAPP</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="w-full py-2.5 text-center block text-xs text-neutral-600 hover:text-brand-dark tracking-wider uppercase font-medium transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
