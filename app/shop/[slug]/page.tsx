import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, getProducts } from '@/lib/supabase';
import { Star, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { generateWhatsAppInquiryUrl } from '@/lib/whatsapp';
import { ProductCard } from '@/components/ui/ProductCard';
import ProductActions from './ProductActions';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | Atelier CutsGood Apothecary`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const allProducts = await getProducts();
  const relatedProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  const whatsappUrl = generateWhatsAppInquiryUrl({
    topic: 'product',
    productName: product.name,
  });

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-brand-border py-4">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Apothecary</span>
          </Link>
        </div>
      </div>

      {/* Main Product Display */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Product Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full bg-neutral-100 border border-brand-border shadow-card overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Details & Purchase */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-brand-teal uppercase block">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-brand-dark mt-1">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center justify-between border-y border-brand-border py-3">
                <span className="font-serif text-3xl font-bold text-brand-dark">${product.price}</span>
                <span className="text-xs font-mono text-neutral-600">{product.volume}</span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <span className="font-semibold text-brand-dark">{product.rating}</span>
                <span className="text-neutral-600">({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg font-medium text-brand-dark">Apothecary Description</h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Ingredients */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-dark block">
                Active Botanical Ingredients:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.map((ing, idx) => (
                  <span key={idx} className="px-3 py-1 bg-white border border-brand-border text-xs text-neutral-700">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Client Interactive Actions: Quantity Selector & Add to Cart */}
            <ProductActions product={product} whatsappUrl={whatsappUrl} />

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-border text-xs text-neutral-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-teal shrink-0" />
                <span>Small-Batch Formulated</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-brand-teal shrink-0" />
                <span>In-Store Pickup Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-white border-t border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-serif text-2xl font-medium text-brand-dark mb-8">
            Complementary Apothecary Essentials
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
