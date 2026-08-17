import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Plus, Home, Phone, Building, Briefcase, Info } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const handleDropdown = (name) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const isActive = (path) => location.pathname === path;

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <nav className=" glass sticky top-0 z-50 py-3 px-4 sm:px-6 md:px-12 flex justify-between items-center transition-all duration-300">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <span className="text-xl sm:text-2xl font-bold font-serif tracking-wide text-gold-gradient">
          KASTURI
        </span>
        <span className="text-[10px] sm:text-xs bg-amber-500/20 text-amber-300 px-1.5 sm:px-2 py-0.5 rounded font-mono uppercase tracking-wider">
          PROPERTIES
        </span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-6 xl:gap-8">
        <Link
          to="/"
          className={`text-sm font-medium hover:text-[var(--primary-gold)] transition-colors ${isActive('/') ? 'text-[var(--primary-gold)]' : 'text-slate-300'}`}
        >
          Home
        </Link>

        <Link
          to="/about"
          className={`text-sm font-medium hover:text-[var(--primary-gold)] transition-colors ${isActive('/about') ? 'text-[var(--primary-gold)]' : 'text-slate-300'}`}
        >
          About us
        </Link>

        {/* Services Dropdown */}
        <div
          className="relative group"
          onMouseEnter={() => setActiveDropdown('services')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <button className="flex items-center gap-1 text-sm font-medium text-slate-300 group-hover:text-[var(--primary-gold)] transition-colors">
            Our Services <ChevronDown size={14} />
          </button>
          <div className="absolute top-full left-0 mt-2 w-64 glass rounded-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-2xl">
            <Link to="/services" className="block px-4 py-2 text-sm text-slate-200 hover:text-[var(--primary-gold)] hover:bg-white/5 rounded-lg transition-colors">
              Property Listing Service
            </Link>
            <Link to="/services" className="block px-4 py-2 text-sm text-slate-200 hover:text-[var(--primary-gold)] hover:bg-white/5 rounded-lg transition-colors">
              Real Estate Brokerage
            </Link>
          </div>
        </div>

        {/* Properties Dropdown */}
        <div
          className="relative group"
          onMouseEnter={() => setActiveDropdown('properties')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <button className="flex items-center gap-1 text-sm font-medium text-slate-300 group-hover:text-[var(--primary-gold)] transition-colors">
            Properties For <ChevronDown size={14} />
          </button>
          <div className="absolute top-full left-0 mt-2 w-56 glass rounded-xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-2xl">
            <Link to="/properties?type=residential" className="block px-4 py-2 text-sm text-slate-200 hover:text-[var(--primary-gold)] hover:bg-white/5 rounded-lg transition-colors">
              Residential
            </Link>
            <Link to="/properties?type=commercial" className="block px-4 py-2 text-sm text-slate-200 hover:text-[var(--primary-gold)] hover:bg-white/5 rounded-lg transition-colors">
              Commercial
            </Link>
            <Link to="/properties?type=industrial" className="block px-4 py-2 text-sm text-slate-200 hover:text-[var(--primary-gold)] hover:bg-white/5 rounded-lg transition-colors">
              Industrial
            </Link>
            <Link to="/properties?type=agricultural" className="block px-4 py-2 text-sm text-slate-200 hover:text-[var(--primary-gold)] hover:bg-white/5 rounded-lg transition-colors">
              Agricultural
            </Link>
          </div>
        </div>

        <Link
          to="/properties?listingType=rent"
          className={`text-sm font-medium hover:text-[var(--primary-gold)] transition-colors ${isActive('/rent') ? 'text-[var(--primary-gold)]' : 'text-slate-300'}`}
        >
          Rent a Property
        </Link>

        <Link
          to="/contact"
          className={`text-sm font-medium hover:text-[var(--primary-gold)] transition-colors ${isActive('/contact') ? 'text-[var(--primary-gold)]' : 'text-slate-300'}`}
        >
          Contact us
        </Link>
      </div>

      {/* Post Property CTA */}
      <div className="hidden lg:flex items-center gap-4">
        <Link
          to="/contact"
          className="gold-gradient text-slate-950 font-semibold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-150"
        >
          Post Property <Plus size={16} />
        </Link>
      </div>

      {/* Mobile Toggle - 44px minimum touch target */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden w-11 h-11 flex items-center justify-center text-slate-200 hover:text-[var(--primary-gold)] transition-colors rounded-lg"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
          style={{ top: 0 }}
        />
      )}

      {/* Mobile Slide-in Drawer */}
      <div
        className={`fixed top-0 right-0 w-[80vw] max-w-[320px] h-[100vh] bg-[#0b0f19] z-50 flex flex-col shadow-2xl border-l border-white/10 transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <span className="text-lg font-bold font-serif text-gold-gradient">Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-all"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body - scrollable */}
        <div className="flex-1  overflow-y-auto p-5 flex flex-col gap-1">
          <Link to="/" onClick={() => setIsOpen(false)} className="py-3 border-b border-white/5 text-slate-200 flex items-center gap-3 text-sm">
            <Home size={18} /> Home
          </Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="py-3 border-b border-white/5 text-slate-200 flex items-center gap-3 text-sm">
            <Info size={18} /> About us
          </Link>

          {/* Services Mobile */}
          <div>
            <button onClick={() => handleDropdown('services')} className="w-full text-left py-3 border-b border-white/5 text-slate-200 flex justify-between items-center text-sm">
              <span className="flex items-center gap-3"><Briefcase size={18} /> Our Services</span>
              <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'services' && (
              <div className="pl-8 flex flex-col gap-1 mt-1 mb-1">
                <Link to="/services" onClick={() => setIsOpen(false)} className="py-2.5 text-sm text-slate-400 hover:text-amber-400 transition-colors">Property Listing Service</Link>
                <Link to="/services" onClick={() => setIsOpen(false)} className="py-2.5 text-sm text-slate-400 hover:text-amber-400 transition-colors">Real Estate Brokerage</Link>
              </div>
            )}
          </div>

          {/* Properties Mobile */}
          <div>
            <button onClick={() => handleDropdown('properties')} className="w-full text-left py-3 border-b border-white/5 text-slate-200 flex justify-between items-center text-sm">
              <span className="flex items-center gap-3"><Building size={18} /> Properties For</span>
              <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === 'properties' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'properties' && (
              <div className="pl-8 flex flex-col gap-1 mt-1 mb-1">
                <Link to="/properties?type=residential" onClick={() => setIsOpen(false)} className="py-2.5 text-sm text-slate-400 hover:text-amber-400 transition-colors">Residential</Link>
                <Link to="/properties?type=commercial" onClick={() => setIsOpen(false)} className="py-2.5 text-sm text-slate-400 hover:text-amber-400 transition-colors">Commercial</Link>
                <Link to="/properties?type=industrial" onClick={() => setIsOpen(false)} className="py-2.5 text-sm text-slate-400 hover:text-amber-400 transition-colors">Industrial</Link>
                <Link to="/properties?type=agricultural" onClick={() => setIsOpen(false)} className="py-2.5 text-sm text-slate-400 hover:text-amber-400 transition-colors">Agricultural</Link>
              </div>
            )}
          </div>

          <Link to="/properties?listingType=rent" onClick={() => setIsOpen(false)} className="py-3 border-b border-white/5 text-slate-200 text-sm">
            Rent a Property
          </Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="py-3 border-b border-white/5 text-slate-200 flex items-center gap-3 text-sm">
            <Phone size={18} /> Contact us
          </Link>
        </div>

        {/* Drawer Footer - CTA */}
        <div className="p-5 border-t border-white/10 safe-bottom">
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="gold-gradient text-slate-950 font-semibold py-3.5 rounded-xl text-center flex items-center justify-center gap-2 text-sm"
          >
            Post Property <Plus size={16} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
