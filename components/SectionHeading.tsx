import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeading = ({ title, subtitle, centered = true }: SectionHeadingProps) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-slate-800 to-slate-600">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
      <div className={`h-1 w-20 bg-accent rounded-full mt-4 ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
};
