import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#060a12] border-t border-[var(--border-glass)] pt-20 pb-10 px-6 md:px-12">
      <div style={{ margin: 'auto' }} className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* About Company */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold font-serif tracking-wide text-gold-gradient">
              KASTURI
            </span>
            <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono uppercase tracking-wider">
              PROPERTIES
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Kasturi Properties is Jodhpur's premier property dealer and listing platform. We help you find residential, commercial, industrial, and agricultural lands with 100% transparency.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-300 hover:text-[var(--primary-gold)] hover:scale-110 transition-all duration-200" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-300 hover:text-[var(--primary-gold)] hover:scale-110 transition-all duration-200" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-300 hover:text-[var(--primary-gold)] hover:scale-110 transition-all duration-200" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-serif text-[var(--primary-gold)] font-medium">Quick Links</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            <li>
              <Link to="/about" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Our Services
              </Link>
            </li>
            <li>
              <Link to="/properties" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Featured Properties
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Get in Touch
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-serif text-[var(--primary-gold)] font-medium">Properties For</h3>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            <li>
              <Link to="/properties?type=residential" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Residential Villas & Plots
              </Link>
            </li>
            <li>
              <Link to="/properties?type=commercial" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Commercial Offices & Shops
              </Link>
            </li>
            <li>
              <Link to="/properties?type=industrial" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Industrial Warehouses & Factories
              </Link>
            </li>
            <li>
              <Link to="/properties?type=agricultural" className="hover:text-[var(--primary-gold)] hover:pl-2 transition-all duration-200 flex items-center gap-2">
                <ArrowRight size={12} /> Agricultural Land & Farms
              </Link>
            </li>
          </ul>
        </div>

        {/* Office Contact Info */}
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-serif text-[var(--primary-gold)] font-medium">Office Information</h3>
          <ul className="flex flex-col gap-4 text-sm text-slate-400">
            <li className="flex gap-3 items-start">
              <MapPin size={18} className="text-[var(--primary-gold)] shrink-0" />
              <span>165, Laxmi Nagar, Paota c road, Jodhpur, Rajasthan, 342001</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={18} className="text-[var(--primary-gold)] shrink-0" />
              <a href="tel:+919876543210" className="hover:text-[var(--primary-gold)] transition-colors">+91 94619 93069</a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={18} className="text-[var(--primary-gold)] shrink-0" />
              <a href="mailto:info@kasturiproperties.com" className="hover:text-[var(--primary-gold)] transition-colors">info@kasturiproperties.com</a>
            </li>
          </ul>
        </div>

      </div>

      <div style={{ margin: 'auto' }} className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Kasturi Properties. All Rights Reserved.</p>
        <div className="flex items-center gap-2 text-slate-400">
          <ShieldCheck size={14} className="text-green-500" />
          <span>Rajasthan's 1st fully localized online listing portal</span>
        </div>
      </div>
    </footer>
  );
}
