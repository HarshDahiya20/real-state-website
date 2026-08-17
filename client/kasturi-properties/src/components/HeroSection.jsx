import React, { useState } from 'react';
import { Search, MapPin, Building, Briefcase, Award } from 'lucide-react';

export default function HeroSection({ onSearch }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      type: activeTab,
      search: searchQuery,
      location: locationQuery
    });
  };

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'agricultural', label: 'Agricultural' }
  ];

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury Real Estate" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left animate-fade-in">
          <span className="text-xs uppercase bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-full font-extrabold tracking-wider w-max mx-auto lg:mx-0 border border-amber-500/30">
            Jodhpur's #1 Real Estate Portal
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white font-serif">
            The Most Trusted Real Estate Agent in <span className="text-gold-gradient">Jodhpur</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-light">
            Property Chahiye? Yahin Aaiye! Find your perfect residential villas, plots, commercial storefronts, and farm lands with complete transparency.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-4 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <Award className="text-amber-500" size={20} />
              <span>100% Verified Listings</span>
            </div>
            <div className="flex items-center gap-2">
              <Building className="text-amber-500" size={20} />
              <span>Rajasthan's First Local Portal</span>
            </div>
          </div>
        </div>

        {/* Right Search Box */}
        <div className="lg:col-span-5 w-full">
          <div className="glass p-6 md:p-8 rounded-3xl shadow-2xl border border-white/10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-serif text-white font-semibold mb-6 text-center lg:text-left">
              Find Your Dream Property
            </h2>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hidden border-b border-white/5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-xs md:text-sm px-4 py-2 rounded-xl whitespace-nowrap font-medium transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'bg-amber-500 text-slate-950 font-bold' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSearch} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">
                  Search Property / Project
                </label>
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter locality, villa name, builders..."
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3.5 pl-12 pr-4 text-slate-200 transition-all placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">
                  Locality / Area
                </label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select 
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3.5 pl-12 pr-4 text-slate-300 transition-all appearance-none"
                  >
                    <option value="" className="bg-[#131b2e] text-slate-300">All Popular Localities</option>
                    <option value="Pal Road" className="bg-[#131b2e] text-slate-300">Pal Road</option>
                    <option value="Basni" className="bg-[#131b2e] text-slate-300">Basni</option>
                    <option value="PWD Ratanada" className="bg-[#131b2e] text-slate-300">PWD Ratanada</option>
                    <option value="Shastri Nagar" className="bg-[#131b2e] text-slate-300">Shastri Nagar</option>
                    <option value="Kheme ka kua" className="bg-[#131b2e] text-slate-300">Kheme ka kua</option>
                    <option value="Boranada" className="bg-[#131b2e] text-slate-300">Boranada</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full gold-gradient text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-amber-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Search size={18} /> Search Properties
              </button>
            </form>
          </div>
        </div>

      </div>

    </section>
  );
}
