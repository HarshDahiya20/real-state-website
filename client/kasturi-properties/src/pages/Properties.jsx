import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import PropertyCard from '../components/PropertyCard';
import { Filter, SlidersHorizontal, Search, MapPin, X } from 'lucide-react';

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Filter States
  const [type, setType] = useState('all');
  const [listingType, setListingType] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [search, setSearch] = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Mock properties for elegant fallback
  const mockProperties = [
    {
      id: '1',
      title: 'Residential Villa in Kheme Ka Kua',
      slug: 'residential-villa-in-kheme-ka-kua',
      price: 3.5,
      priceLabel: 'cr',
      area: 133.33,
      areaUnit: 'Sq yards',
      type: 'residential',
      subType: 'Residential Villa',
      listingType: 'sale',
      location: 'Kheme Ka Kua, Jodhpur',
      images: []
    },
    {
      id: '2',
      title: 'Residential Plot in Shastri Nagar',
      slug: 'residential-plot-in-shastri-nagar',
      price: 12.0,
      priceLabel: 'cr',
      area: 600.0,
      areaUnit: 'Sq yards',
      type: 'residential',
      subType: 'Residential Plot',
      listingType: 'sale',
      location: 'Shastri Nagar, Jodhpur',
      images: []
    },
    {
      id: '3',
      title: 'Agricultural Land in Pali Road',
      slug: 'agricultural-land-in-pali-road',
      price: 90.0,
      priceLabel: 'cr',
      area: 36.0,
      areaUnit: 'Bigha',
      type: 'agricultural',
      subType: 'Agricultural Land',
      listingType: 'sale',
      location: 'Pali Road, Jodhpur',
      images: []
    },
    {
      id: '4',
      title: 'Premium Plot in PWD Area Ratanada',
      slug: 'residential-plot-in-pwd-area',
      price: 25.0,
      priceLabel: 'cr',
      area: 2200.0,
      areaUnit: 'Sq yards',
      type: 'residential',
      subType: 'Residential Plot',
      listingType: 'sale',
      location: 'PWD Ratanada, Jodhpur',
      images: []
    }
  ];

  // Parse URL queries on load
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const typeParam = searchParams.get('type');
    const listingParam = searchParams.get('listingType');
    const searchParam = searchParams.get('search');
    const locationParam = searchParams.get('location');

    if (typeParam) setType(typeParam);
    if (listingParam) setListingType(listingParam);
    if (searchParam) setSearch(searchParam);
    if (locationParam) setSearch(locationParam);
  }, [location.search]);

  // Fetch properties
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/properties`);
        if (res.data && res.data.success && res.data.data.length > 0) {
          setProperties(res.data.data);
        } else {
          setProperties(mockProperties);
        }
      } catch (err) {
        console.warn('API connection failed. Using mock property data.');
        setProperties(mockProperties);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  // Filter application
  useEffect(() => {
    let result = [...properties];

    if (type !== 'all') {
      result = result.filter(p => p.type.toLowerCase() === type.toLowerCase());
    }

    if (listingType !== 'all') {
      result = result.filter(p => p.listingType.toLowerCase() === listingType.toLowerCase());
    }

    if (minPrice) {
      result = result.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.location.toLowerCase().includes(q) ||
        p.subType.toLowerCase().includes(q)
      );
    }

    setFilteredProperties(result);
  }, [properties, type, listingType, minPrice, maxPrice, search]);

  const clearFilters = () => {
    setType('all');
    setListingType('all');
    setMinPrice('');
    setMaxPrice('');
    setSearch('');
  };

  return (
    <div className="min-h-screen py-16 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col gap-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif text-white font-semibold">Properties In Jodhpur</h1>
          <p className="text-sm text-slate-400 mt-1">Found {filteredProperties.length} verified listings ready for review.</p>
        </div>

        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setShowMobileFilters(true)}
          className="lg:hidden flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 hover:border-amber-500/20 text-slate-300 font-semibold rounded-xl text-sm transition-all duration-200"
        >
          <Filter size={18} /> Filters & Search
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Filters Sidebar - Desktop */}
        <div className="hidden lg:block lg:col-span-3 glass p-6 rounded-3xl border border-white/5 sticky top-28 flex flex-col gap-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <h3 className="font-serif text-white font-medium flex items-center gap-2">
              <SlidersHorizontal size={18} className="text-amber-500" /> Filters
            </h3>
            <button 
              onClick={clearFilters}
              className="text-xs text-slate-400 hover:text-amber-400 transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Search bar inside filters */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Keyword Search</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Locality, villa, BHK..."
                className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-3 text-sm text-slate-200 transition-colors placeholder-slate-600"
              />
            </div>
          </div>

          {/* Sector Category */}
          <div className="flex flex-col gap-2 pt-4">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Property Sector</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-3 text-sm text-slate-300 transition-colors"
            >
              <option value="all" className="bg-[#131b2e]">All Sectors</option>
              <option value="residential" className="bg-[#131b2e]">Residential</option>
              <option value="commercial" className="bg-[#131b2e]">Commercial</option>
              <option value="industrial" className="bg-[#131b2e]">Industrial</option>
              <option value="agricultural" className="bg-[#131b2e]">Agricultural</option>
            </select>
          </div>

          {/* Listing Type */}
          <div className="flex flex-col gap-2 pt-4">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Listing Type</label>
            <div className="grid grid-cols-3 gap-2">
              {['all', 'sale', 'rent'].map((l) => (
                <button
                  key={l}
                  onClick={() => setListingType(l)}
                  className={`text-xs py-2 rounded-lg capitalize font-medium transition-all ${
                    listingType === l 
                      ? 'bg-amber-500 text-slate-950 font-bold' 
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div className="flex flex-col gap-2 pt-4">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Budget (₹ Cr)</label>
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="number" 
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min Cr"
                className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-2.5 px-3 text-xs text-slate-200 transition-colors placeholder-slate-600"
              />
              <input 
                type="number" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max Cr"
                className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-2.5 px-3 text-xs text-slate-200 transition-colors placeholder-slate-600"
              />
            </div>
          </div>

        </div>

        {/* Property Grid List */}
        <div className="lg:col-span-9 flex flex-col gap-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((p) => (
                <div key={p} className="glass rounded-2xl h-[380px] animate-pulse"></div>
              ))}
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="glass p-12 rounded-3xl border border-white/5 text-center flex flex-col items-center gap-4">
              <MapPin size={48} className="text-amber-500/50" />
              <h3 className="text-xl font-serif text-white font-medium">No Properties Found</h3>
              <p className="text-sm text-slate-400 max-w-sm">We couldn't find any listings matching your active filter configuration. Try expanding your search terms.</p>
              <button 
                onClick={clearFilters}
                className="gold-gradient text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs hover:scale-105 transition-all mt-2"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id || property._id} property={property} />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Mobile Filters Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex justify-end lg:hidden">
          <div className="w-[85vw] max-w-sm bg-[#0e1424] h-full p-6 flex flex-col gap-6 shadow-2xl overflow-y-auto border-l border-white/10">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <h3 className="font-serif text-white font-medium flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-amber-500" /> Filters
              </h3>
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Keyword Search */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Keyword Search</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="text" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Locality, villa, BHK..."
                  className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-2.5 pl-10 pr-3 text-sm text-slate-200 transition-colors placeholder-slate-600"
                />
              </div>
            </div>

            {/* Sector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Property Sector</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-3 text-sm text-slate-300 transition-colors"
              >
                <option value="all" className="bg-[#131b2e]">All Sectors</option>
                <option value="residential" className="bg-[#131b2e]">Residential</option>
                <option value="commercial" className="bg-[#131b2e]">Commercial</option>
                <option value="industrial" className="bg-[#131b2e]">Industrial</option>
                <option value="agricultural" className="bg-[#131b2e]">Agricultural</option>
              </select>
            </div>

            {/* Type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Listing Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['all', 'sale', 'rent'].map((l) => (
                  <button
                    key={l}
                    onClick={() => setListingType(l)}
                    className={`text-xs py-2 rounded-lg capitalize font-medium transition-all ${
                      listingType === l 
                        ? 'bg-amber-500 text-slate-950 font-bold' 
                        : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-2">
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Budget (₹ Cr)</label>
              <div className="grid grid-cols-2 gap-2">
                <input 
                  type="number" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min Cr"
                  className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-2.5 px-3 text-xs text-slate-200 transition-colors placeholder-slate-600"
                />
                <input 
                  type="number" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max Cr"
                  className="w-full bg-white/5 border border-white/10 focus:border-amber-500 focus:outline-none rounded-xl py-2.5 px-3 text-xs text-slate-200 transition-colors placeholder-slate-600"
                />
              </div>
            </div>

            <button 
              onClick={() => { clearFilters(); setShowMobileFilters(false); }}
              className="w-full border border-white/10 text-slate-400 py-3 rounded-xl text-xs font-semibold hover:bg-white/5 mt-4"
            >
              Reset Filters
            </button>
            <button 
              onClick={() => setShowMobileFilters(false)}
              className="w-full gold-gradient text-slate-950 font-bold py-3.5 rounded-xl text-xs shadow-lg shadow-amber-500/10"
            >
              Apply Filter Selection
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
