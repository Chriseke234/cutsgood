import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight, User } from 'lucide-react';
import { BlogPost } from '../../lib/types';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group bg-white border border-brand-border hover:border-brand-teal transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-subtle hover:shadow-card">
      {/* Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-brand-dark text-white text-[9px] uppercase tracking-widest font-semibold px-2.5 py-1">
          {post.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-xs text-neutral-600 mb-2">
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span>
            <span>•</span>
            <span className="text-[11px]">{post.publishedAt}</span>
          </div>

          <Link href={`/blog/${post.slug}`}>
            <h3 className="font-serif text-xl font-medium text-brand-dark group-hover:text-brand-teal transition-colors line-clamp-2">
              {post.title}
            </h3>
          </Link>

          <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 font-light line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Footer info & Read More */}
        <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 rounded-full overflow-hidden bg-neutral-200">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                sizes="24px"
                className="object-cover"
              />
            </div>
            <span className="text-xs text-neutral-600 font-medium">{post.author.name}</span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="text-xs text-neutral-600 hover:text-brand-teal font-medium tracking-wide flex items-center gap-1 group-hover:gap-1.5 transition-all"
          >
            <span>Read</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-teal" />
          </Link>
        </div>
      </div>
    </article>
  );
}
