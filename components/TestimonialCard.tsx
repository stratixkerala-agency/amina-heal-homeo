import React from 'react';
import { Card } from './Card';
import { Quote, Star } from 'lucide-react';

interface TestimonialCardProps {
  content: string;
  author: string;
  role?: string;
  rating?: number;
}

export const TestimonialCard = ({ content, author, role = "Patient", rating = 5 }: TestimonialCardProps) => {
  return (
    <Card className="flex flex-col h-full relative overflow-hidden">
      <div className="absolute -top-2 -right-2 text-accent/10">
        <Quote size={80} />
      </div>
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-accent text-accent" />
        ))}
      </div>
      <p className="text-slate-600 italic mb-6 relative z-10 leading-relaxed">
        &quot;{content}&quot;
      </p>
      <div className="mt-auto flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">
          {author[0]}
        </div>
        <div>
          <h4 className="font-bold text-slate-800 text-sm">{author}</h4>
          <p className="text-slate-400 text-xs">{role}</p>
        </div>
      </div>
    </Card>
  );
};
