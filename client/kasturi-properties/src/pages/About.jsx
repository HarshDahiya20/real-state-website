import React from 'react';
import { Award, ShieldAlert, BadgeCheck, Users2, Sparkles, Milestone } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen py-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col gap-20">
      
      {/* Hero Header */}
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <span className="text-xs uppercase bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-full font-extrabold tracking-wider w-max mx-auto border border-amber-500/30">
          Corporate Profile
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">About Kasturi Properties</h1>
        <p className="text-slate-400 text-base md:text-lg">
          Jodhpur's premier property dealer and listing portal, committed to complete transparency, trust, and exceptional service in every real estate deal.
        </p>
      </div>

      {/* Grid: Image + Description */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass border border-white/5 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80" 
            alt="Real estate board discussion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white font-medium">Your Dream Property, Verified By Experts</h2>
          <p className="text-slate-300 leading-relaxed text-sm md:text-base">
            Founded with a vision to streamline real estate in Jodhpur, Kasturi Properties bridges the gap between home-buyers, corporate investors, agricultural farm seekers, and land owners.
          </p>
          <p className="text-slate-300 leading-relaxed text-sm md:text-base">
            In an industry often clouded by ambiguous brokers and complex paperwork, we pride ourselves on delivering verified JDA approved listings, transparent direct-seller rates, and complete legal validation.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="glass p-4 rounded-2xl flex flex-col gap-1 border border-white/5">
              <span className="text-2xl font-bold text-amber-400 font-serif">120+</span>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Properties Sold</span>
            </div>
            <div className="glass p-4 rounded-2xl flex flex-col gap-1 border border-white/5">
              <span className="text-2xl font-bold text-amber-400 font-serif">100%</span>
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Legal Transparency</span>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="flex flex-col gap-12">
        <div className="text-center flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-serif text-white font-medium">Our Core Values</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-2 rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <BadgeCheck size={24} />
            </div>
            <h3 className="text-lg font-serif text-white font-semibold">Integrity First</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              We present accurate documents, transparent pricing, and zero markup margins, ensuring mutual peace of mind in every transaction.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Milestone size={24} />
            </div>
            <h3 className="text-lg font-serif text-white font-semibold">Customer-Centric</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your parameters dictate our search. From modular villa customization guidance to complex agricultural irrigation records, we serve you.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Users2 size={24} />
            </div>
            <h3 className="text-lg font-serif text-white font-semibold">Jodhpur Local Experts</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Having decades of collective local intelligence on Pal Road, Basni, Boranada, Shastri Nagar, and Ratanada, we provide superior location guidance.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
