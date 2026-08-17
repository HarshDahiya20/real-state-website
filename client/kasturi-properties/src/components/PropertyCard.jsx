import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Home } from 'lucide-react';
import { UPLOAD_BASE_URL } from '../config';

export default function PropertyCard({ property }) {
  const { title, slug, price, priceLabel, area, areaUnit, type, subType, listingType, location, images } = property;

  const defaultImage = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80';
  const displayImage = images && images.length > 0 ? `${UPLOAD_BASE_URL}/properties/${images[0]}` : defaultImage;

  return (
    <div className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 hover:border-amber-500/20 transition-all duration-300 flex flex-col h-full shadow-lg">
      
      {/* Property Image & Badges */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={displayImage} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { e.target.src = defaultImage; }}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="text-[10px] tracking-wider font-extrabold uppercase bg-amber-500 text-slate-950 px-2.5 py-1 rounded-md shadow-lg">
            {type}
          </span>
          <span className="text-[10px] tracking-wider font-extrabold uppercase bg-slate-900/90 text-amber-400 px-2.5 py-1 rounded-md border border-amber-500/30">
            For {listingType}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <span className="text-xs text-[var(--primary-gold)] font-semibold uppercase tracking-wider mb-2 block">
            {subType}
          </span>
          <Link to={`/properties/${slug}`}>
            <h3 className="text-lg font-serif text-slate-100 line-clamp-2 hover:text-[var(--primary-gold)] transition-colors mb-2">
              {title}
            </h3>
          </Link>
          <div className="flex items-start gap-1.5 text-slate-400 text-sm">
            <MapPin size={16} className="text-amber-500/80 shrink-0 mt-0.5" />
            <span className="line-clamp-1">{location}</span>
          </div>
        </div>

        {/* Stats and Specs */}
        <div className="pt-4 border-t border-white/5 flex justify-between items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">Price</span>
            <span className="text-xl font-bold text-amber-400">
              ₹ {price} {priceLabel}
            </span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">Area</span>
            <span className="text-sm font-semibold text-slate-300">
              {area} {areaUnit}
            </span>
          </div>
        </div>

        {/* CTA */}
        <Link 
          to={`/properties/${slug}`}
          className="w-full text-center py-2.5 bg-white/5 hover:bg-[var(--primary-gold)] text-slate-300 hover:text-slate-950 font-semibold rounded-xl text-xs tracking-wide flex items-center justify-center gap-2 border border-white/10 hover:border-transparent transition-all duration-200"
        >
          More Details <ArrowRight size={14} />
        </Link>
      </div>

    </div>
  );
}
