import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white font-bold text-xl nm-extruded">
                H
              </div>
              <span className="font-heading font-bold text-lg">
                HEAL WITH <span className="text-accent">HOMOEOPATHY</span>
              </span>
            </Link>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Premium homoeopathy multispeciality clinic focused on personalized, gentle, and effective treatment with high patient satisfaction.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full nm-extruded bg-background flex items-center justify-center text-slate-500 hover:text-accent transition-colors">
                <Globe size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#about" className="text-slate-500 hover:text-accent transition-colors">About Dr. Amina</Link></li>
              <li><Link href="#services" className="text-slate-500 hover:text-accent transition-colors">Our Services</Link></li>
              <li><Link href="#why-us" className="text-slate-500 hover:text-accent transition-colors">Why Choose Us</Link></li>
              <li><Link href="#testimonials" className="text-slate-500 hover:text-accent transition-colors">Testimonials</Link></li>
              <li><Link href="#faq" className="text-slate-500 hover:text-accent transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-slate-500">+91 96339 35741</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-slate-500">info@aminasheal.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-slate-500">Opposite Partha&apos;s Theatre, Mangad, Kollam</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase tracking-wider text-sm">Locations</h4>
            <ul className="flex flex-col gap-4">
              <li className="text-slate-500">
                <p className="font-bold text-slate-700 text-xs uppercase mb-1">Main Location</p>
                Opposite Partha&apos;s Theatre, Mangad / Kallumthazham, Kollam, Kerala – 691004
              </li>
              <li className="text-slate-500">
                <p className="font-bold text-slate-700 text-xs uppercase mb-1">Branch</p>
                Opposite Hanuman Temple, Andamukkam, Kollam
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm text-center">
            © {new Date().getFullYear()} Dr Amina&apos;s HEAL WITH HOMOEOPATHY. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm">
            Designed with Care
          </p>
        </div>
      </div>
    </footer>
  );
};
