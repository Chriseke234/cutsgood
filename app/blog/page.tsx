import React from 'react';
import { BLOG_POSTS, BUSINESS_INFO } from '../../lib/data';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { BlogCard } from '../../components/ui/BlogCard';

export const metadata = {
  title: `Grooming Journal & Barber Tips | ${BUSINESS_INFO.name}`,
  description: 'Editorial guides on men haircut frequencies, beard maintenance, fade styling, and master barber craft.',
};

export default function BlogPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border text-center">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.25em] text-brand-teal uppercase mb-3 block">
            THE ATELIER JOURNAL
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-dark tracking-tight leading-tight max-w-3xl mx-auto">
            Grooming Wisdom & Craft Insights
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Written by our master barbers. Practical advice on maintaining structure between appointments, botanical hair health, and timeless styling.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 lg:py-24 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
