import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/supabase';
import { Clock, ArrowLeft, Calendar, ArrowRight, Tag } from 'lucide-react';
import { BlogCard } from '@/components/ui/BlogCard';

interface BlogPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: BlogPageProps) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: `${post.title} | Atelier CutsGood Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: BlogPageProps) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const allPosts = await getBlogPosts();
  const relatedPosts = allPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-brand-border py-4">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Journal</span>
          </Link>
        </div>
      </div>

      {/* Article Container */}
      <article className="py-16 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category & Title */}
        <div className="text-center space-y-4">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase px-3 py-1 bg-white border border-brand-border inline-block">
            {post.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-brand-dark tracking-tight leading-tight">
            {post.title}
          </h1>

          {/* Author Metadata */}
          <div className="flex items-center justify-center gap-4 text-xs text-neutral-600 pt-2 border-b border-brand-border pb-6">
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7 rounded-full overflow-hidden bg-neutral-200">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
              <span className="font-medium text-brand-dark">{post.author.name} ({post.author.role})</span>
            </div>
            <span>•</span>
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <Clock className="w-3.5 h-3.5 text-brand-teal" /> {post.readTime}
            </span>
            <span>•</span>
            <span className="text-[11px]">{post.publishedAt}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 my-8 border border-brand-border shadow-card">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        {/* Editorial Content */}
        <div className="prose prose-neutral max-w-none text-brand-dark leading-relaxed space-y-6 text-sm sm:text-base font-light">
          {post.content.map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-10 pt-6 border-t border-brand-border flex flex-wrap items-center gap-2">
          <span className="text-xs text-neutral-600 font-medium uppercase tracking-wider mr-2">Tags:</span>
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 bg-white border border-brand-border text-neutral-700">
              #{tag}
            </span>
          ))}
        </div>

        {/* In-Article Booking Ribbon */}
        <div className="mt-12 p-8 bg-white border border-brand-border shadow-card flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-medium text-brand-dark">
              Ready for your next signature cut?
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              Book a chair with Marcus, Daniel, James, or Julian today.
            </p>
          </div>
          <Link
            href="/book"
            className="px-6 py-3 bg-brand-dark text-white hover:bg-brand-teal text-xs font-semibold tracking-wider uppercase transition-colors shrink-0"
          >
            Book Appointment
          </Link>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-white border-t border-brand-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-serif text-2xl font-medium text-brand-dark mb-8">
            More from The Atelier Journal
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((rel) => (
              <BlogCard key={rel.id} post={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
