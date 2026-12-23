import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left' | 'right';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  const alignClasses = {
    center: 'text-center mx-auto items-center',
    left: 'text-left mr-auto items-start',
    right: 'text-right ml-auto items-end',
  };

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses[align]} ${className}`}>
      {eyebrow && (
        <span
          className={`text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase mb-2.5 ${
            isDark ? 'text-brand-gold' : 'text-brand-teal'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight font-medium tracking-tight ${
          isDark ? 'text-white' : 'text-brand-dark'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed font-light max-w-[65ch] ${
            isDark ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          {description}
        </p>
      )}
      <div
        className={`w-12 h-[2px] mt-4 ${
          isDark ? 'bg-brand-teal' : 'bg-brand-dark'
        } ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </div>
  );
}
