import React from 'react';
import { Card } from './Card';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const ServiceCard = ({ title, description, icon: Icon }: ServiceCardProps) => {
  return (
    <Card hover className="flex flex-col h-full group">
      <div className="w-14 h-14 rounded-2xl bg-background nm-inset flex items-center justify-center text-accent mb-6 transition-transform duration-300 group-hover:scale-110">
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-500 line-clamp-3 mb-4">
        {description}
      </p>
      <div className="mt-auto">
        <span className="text-accent font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
          Learn more 
          <span className="text-xl">→</span>
        </span>
      </div>
    </Card>
  );
};
