import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeHelp, FileText, BadgePercent, ShieldCheck, Landmark, HardHat } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen py-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col gap-20">
      
      {/* Header */}
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <span className="text-xs uppercase bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-full font-extrabold tracking-wider w-max mx-auto border border-amber-500/30">
          Professional Services
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">Our Professional Offerings</h1>
        <p className="text-slate-400 text-base md:text-lg">
          We offer specialized real estate listing, verified brokerage, and asset management services tailored specifically to the Jodhpur market.
        </p>
      </div>

      {/* Grid List of Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Service 1 */}
        <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col justify-between gap-6 hover:border-amber-500/20 transition-all duration-300">
          <div className="flex flex-col gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <FileText size={28} />
            </div>
            <h3 className="text-2xl font-serif text-white font-semibold">Real Estate Property Listing</h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              List your residential plots, commercial shops, industrial warehouses, or agricultural fields on Jodhpurs most elite localized online property index. Reach hundreds of pre-verified buyers.
            </p>
          </div>
          <Link to="/contact" className="text-amber-400 hover:text-amber-300 text-sm font-semibold flex items-center gap-1.5 mt-2">
            Post Your Property Now &rarr;
          </Link>
        </div>

        {/* Service 2 */}
        <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col justify-between gap-6 hover:border-amber-500/20 transition-all duration-300">
          <div className="flex flex-col gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <BadgePercent size={28} />
            </div>
            <h3 className="text-2xl font-serif text-white font-semibold">Elite Real Estate Brokerage</h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              Get premium end-to-end guidance from our senior local brokers. We negotiate fair market pricing, prepare secure purchase proposals, and arrange smooth execution.
            </p>
          </div>
          <Link to="/contact" className="text-amber-400 hover:text-amber-300 text-sm font-semibold flex items-center gap-1.5 mt-2">
            Consult a Broker &rarr;
          </Link>
        </div>

        {/* Service 3 */}
        <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col justify-between gap-6 hover:border-amber-500/20 transition-all duration-300">
          <div className="flex flex-col gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-2xl font-serif text-white font-semibold">JDA Registry & Legal Verification</h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              Avoid disputes. Our specialized in-house land registry audit team reviews legal Jodhpur Development Authority approvals and clean patta entries prior to contract signing.
            </p>
          </div>
          <Link to="/contact" className="text-amber-400 hover:text-amber-300 text-sm font-semibold flex items-center gap-1.5 mt-2">
            Verify Land Records &rarr;
          </Link>
        </div>

        {/* Service 4 */}
        <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col justify-between gap-6 hover:border-amber-500/20 transition-all duration-300">
          <div className="flex flex-col gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Landmark size={28} />
            </div>
            <h3 className="text-2xl font-serif text-white font-semibold">Agricultural Estate Consulting</h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              Specialized consultancy for large farm tracts on Pali Road, Boranada, and Salawas. We verify water table data, agricultural power lines, and crop feasibility reports.
            </p>
          </div>
          <Link to="/contact" className="text-amber-400 hover:text-amber-300 text-sm font-semibold flex items-center gap-1.5 mt-2">
            Get Farm Consultancy &rarr;
          </Link>
        </div>

      </div>

    </div>
  );
}
