import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, UPLOAD_BASE_URL } from '../config';
import HeroSection from '../components/HeroSection';
import PropertyCard from '../components/PropertyCard';
import { Shield, Sparkles, Handshake, Users, Award, MapPin } from 'lucide-react';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  // const mockTestimonials = [
  //   {
  //     id: '1',
  //     name: 'Dinesh Patwa',
  //     designation: 'Business Owner',
  //     review: 'I had an outstanding experience with Kasturi Properties. They helped me find a prime commercial space on Pal Road. Their transparency and professionalism are unmatched in Jodhpur.',
  //     rating: 5
  //   },
  //   {
  //     id: '2',
  //     name: 'Ravi Sharma',
  //     designation: 'NRI Client',
  //     review: 'Being away from Jodhpur, I was worried about purchasing land. Kasturi Properties verified all land registry entries and guided me step-by-step. Absolutely trusted advisors!',
  //     rating: 5
  //   }
  // ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const propRes = await axios.get(`${API_BASE_URL}/properties`);
        if (propRes.data && propRes.data.success && propRes.data.data.length > 0) {
          setProperties(propRes.data.data);
        } else {
          setProperties(mockProperties);
        }
      } catch (err) {
        console.warn('API connection failed. Using high-fidelity mock data.');
        setProperties(mockProperties);
      }

      try {
        const testRes = await axios.get(`${API_BASE_URL}/testimonials`);
        console.log(testRes);
        
        if (testRes.data && testRes.data.success && testRes.data.data.length > 0) {
          setTestimonials(testRes.data.data);
        } else {
          setTestimonials(mockTestimonials);
        }
      } catch (err) {
        setTestimonials(mockTestimonials);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleHeroSearch = (filters) => {
    const queryParams = new URLSearchParams();
    if (filters.type && filters.type !== 'all') queryParams.append('type', filters.type);
    if (filters.search) queryParams.append('search', filters.search);
    if (filters.location) queryParams.append('location', filters.location);
    navigate(`/properties?${queryParams.toString()}`);
  };

  const categories = [
    { name: 'Residential', count: '124+ Properties', path: '/properties?type=residential', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80' },
    { name: 'Commercial', count: '45+ Properties', path: '/properties?type=commercial', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80' },
    { name: 'Industrial', count: '18+ Properties', path: '/properties?type=industrial', img: 'data:image/jpeg;base64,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' },
    { name: 'Agricultural', count: '62+ Properties', path: '/properties?type=agricultural', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80' }
  ];

  const popularLocalities = ['Basni', 'Boranada', 'Chopasni Road', 'Kheme Ka Kua', 'Pal By Pass', 'Pal Road', 'Paota', 'Sardarpura', 'Shastri Nagar'];

  return (
    <div className="">
      {/* Hero Header */}
      <HeroSection onSearch={handleHeroSearch} />

      {/* Popular localities ticker */}
      <div className="bg-[#0e1424] border-y border-white/5 py-3 sm:py-4 px-4 sm:px-6 overflow-x-auto scrollbar-hidden whitespace-nowrap text-center">
        <span className="text-xs uppercase tracking-widest text-[var(--primary-gold)] font-bold mr-6 inline-block">Popular Localities:</span>
        {popularLocalities.map((loc, idx) => (
          <span
            key={loc}
            onClick={() => navigate(`/properties?search=${encodeURIComponent(loc)}`)}
            className="text-xs text-slate-400 hover:text-amber-400 cursor-pointer font-medium transition-all"
          >
            {loc} {idx !== popularLocalities.length - 1 && <span className="mx-3 opacity-30 text-slate-600">|</span>}
          </span>
        ))}
      </div>

      {/* Categories */}
      <section className=" max-w-7xl mx-auto">
        <div className='py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 '>
          <div className="text-center mb-16 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[var(--primary-gold)] font-bold">Categories</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-white">Explore Properties by Sector</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto mt-2 rounded"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.name}
                onClick={() => navigate(cat.path)}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-xl font-serif text-white group-hover:text-amber-400 transition-colors font-medium">{cat.name}</h3>
                  <span className="text-xs text-slate-400 mt-1">{cat.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>


      </section>

      {/* Impactful Properties / Featured */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#080d17] border-y border-white/5 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div className="flex flex-col gap-3 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-[var(--primary-gold)] font-bold">Featured Listing</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-white">Our Most Impactful Properties</h2>
              <div className="w-20 h-1 bg-amber-500 mx-auto md:mx-0 mt-2 rounded"></div>
            </div>
            <button
              onClick={() => navigate('/properties')}
              className="px-6 py-3 border border-amber-500/20 hover:border-amber-500 hover:text-amber-400 text-slate-300 font-semibold rounded-xl text-sm transition-all duration-200"
            >
              View All Properties
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {loading ? (
              [1, 2, 3].map((placeholder) => (
                <div key={placeholder} className="glass rounded-2xl h-[380px] animate-pulse"></div>
              ))
            ) : (
              properties.slice(0, 3).map((property) => (
                <PropertyCard key={property.id || property._id} property={property} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 flex flex-col gap-3">
          <span className="text-xs uppercase tracking-widest text-[var(--primary-gold)] font-bold">Our Advantage</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-white">Why Kasturi Properties?</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-2 rounded"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center">

          <div className="glass p-8 rounded-3xl flex flex-col items-center gap-4 hover:-translate-y-1 transition-transform border border-white/5">
            <div className="w-16 h-16 rounded-2xl gold-gradient text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <Shield size={32} />
            </div>
            <h3 className="text-xl font-serif text-slate-100 font-semibold mt-2">100% Legal Verification</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              We verify JDA approvals, land registry deeds, and clean titles before listing any asset to protect your hard-earned investments.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl flex flex-col items-center gap-4 hover:-translate-y-1 transition-transform border border-white/5">
            <div className="w-16 h-16 rounded-2xl gold-gradient text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <Sparkles size={32} />
            </div>
            <h3 className="text-xl font-serif text-slate-100 font-semibold mt-2">Modern Presentation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Each property features dynamic layouts, clear images, exact coordinates, and transparent pricing guides.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl flex flex-col items-center gap-4 hover:-translate-y-1 transition-transform border border-white/5">
            <div className="w-16 h-16 rounded-2xl gold-gradient text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <Handshake size={32} />
            </div>
            <h3 className="text-xl font-serif text-slate-100 font-semibold mt-2">No Hidden Commissions</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              We guarantee a fully professional direct-brokerage experience with zero hidden fees. Clear pricing, honest transactions.
            </p>
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#080d17] border-t border-white/5 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-16 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[var(--primary-gold)] font-bold">Client Reviews</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-white">What Our Customers Say</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto mt-2 rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {testimonials.map((test) => (
              <div key={test.id || test._id} className="glass p-8 rounded-3xl border border-white/5 flex flex-col justify-between gap-6 hover:border-amber-500/10 transition-colors">
                <p className="text-slate-300 italic text-base leading-relaxed">
                  "{test.review}"
                </p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                  {test.image ? (
                    <img
                      src={`${UPLOAD_BASE_URL}/kasturi-testimonials/${test.image}`}
                      alt={test.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/20 flex-shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full gold-gradient text-slate-950 flex items-center justify-center font-bold text-lg font-serif flex-shrink-0">
                      {test.name[0]}
                    </div>
                  )}
                  <div>
                    <h4 className="text-slate-100 font-serif font-semibold">{test.name}</h4>
                    <span className="text-xs text-slate-500">{test.designation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
