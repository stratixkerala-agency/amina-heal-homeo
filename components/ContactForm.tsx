"use client";

import React, { useState } from 'react';
import { Button } from './Button';
import { Card } from './Card';
import { Send } from 'lucide-react';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! This is a demo form. In a real application, this would send an email or save to a database.");
    setFormData({ name: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Card variant="extruded" className="w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-semibold text-slate-600 ml-2">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full h-12 px-4 rounded-2xl bg-background nm-inset outline-none focus:ring-2 focus:ring-accent/30 transition-all text-slate-700 placeholder:text-slate-400"
            placeholder="John Doe"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-semibold text-slate-600 ml-2">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full h-12 px-4 rounded-2xl bg-background nm-inset outline-none focus:ring-2 focus:ring-accent/30 transition-all text-slate-700 placeholder:text-slate-400"
            placeholder="+91 XXXXX XXXXX"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm font-semibold text-slate-600 ml-2">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full p-4 rounded-2xl bg-background nm-inset outline-none focus:ring-2 focus:ring-accent/30 transition-all text-slate-700 placeholder:text-slate-400 resize-none"
            placeholder="How can we help you?"
          />
        </div>

        <Button type="submit" variant="primary" className="mt-2 gap-2">
          <Send size={18} />
          Book Appointment
        </Button>
      </form>
    </Card>
  );
};
