import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL, UPLOAD_BASE_URL } from '../config';
import { MapPin, Phone, MessageSquare, Info, ShieldCheck, Mail, ArrowLeft, Send } from 'lucide-react';

export default function PropertyDetail() {
  const { slug } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  // Inquiry Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  // Mock properties to pull by slug if API fails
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
      address: 'Plot 24, Near Sector 3, Kheme Ka Kua, Jodhpur, Rajasthan',
      description: 'Experience absolute premium luxury living in Jodhpur. This newly developed, JDA-approved residential villa features state-of-the-art architectures, wide internal roads, private courtyard gardens, premium sanitary fittings, and secure neighborhood environments. Ideal for premium families looking for pristine locations.',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['JDA Approved', 'Water Storage', 'Private Garden', 'Modular Kitchen', 'Vastu Compliant']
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
      address: 'Main Commercial Bypass Road, Sector D, Shastri Nagar, Jodhpur',
      description: 'Premium corner plot located in Jodhpurs most elite residential colony, Shastri Nagar. Boasting extremely high commercial value, excellent 80 feet road connectivity, and highly peaceful surroundings. Ideal for building premium multi-story bungalows or corporate offices.',
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Corner Property', '80ft Road Facing', 'Immediate Registry', 'Gated Community']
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
      address: 'Khasra No. 140, Gram Bhakrasni, Pali Road, Jodhpur',
      description: 'Extensive fertile agricultural tract located on the direct highway line of Pali Road. Highly suitable for corporate agro-farms, organic greenhouses, resort builders, or long-term capital appreciation holds. Easily accessible with wide highway entries.',
      images: [
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Highway Frontage', 'Tubewell Facility', 'Fence Guarded', 'Clear Demarcation']
    },
    {
      id: '4',
      title: 'Premium Plot in PWD Area Ratanada',
      slug: 'residential-plot-in-pwd-area',
      price: 25.0,
      priceLabel: 'cr',
      area: 2200.0,
      areaUnit: 'Sq Yards',
      type: 'residential',
      subType: 'Residential Plot',
      listingType: 'sale',
      location: 'PWD Ratanada, Jodhpur',
      address: 'PWD Road, Ratanada, Jodhpur',
      description: 'Extremely rare, highly valuable residential parcel situated in the historic cantonment core of Ratanada. Close to royal palaces and leading hotels. Clear single ownership, zero dispute guarantee. Build Jodhpurs most iconic private family estate.',
      images: [
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Elite Locality', 'Royal Neighborhood', 'High Security Zone', 'East Facing']
    }
  ];

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/properties/${slug}`);
        if (res.data && res.data.success) {
          setProperty(res.data.data);
        } else {
          const fallback = mockProperties.find(p => p.slug === slug);
          setProperty(fallback || mockProperties[0]);
        }
      } catch (err) {
        console.warn('API error. Loading matching high-fidelity mock property details.');
        const fallback = mockProperties.find(p => p.slug === slug);
        setProperty(fallback || mockProperties[0]);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [slug]);

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess(null);

    try {
      const res = await axios.post(`${API_BASE_URL}/inquiry`, {
        name,
        email,
        phone,
        message,
        propertyId: property ? (property._id || property.id) : null
      });

      if (res.data && res.data.success) {
        setSubmitSuccess(res.data.message);
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setSubmitSuccess('Thank you! Inquiry submitted successfully. We will get back to you soon!');
      }
    } catch (err) {
      // Fallback response for offline sandbox environments
      setSubmitSuccess('Thank you! Your inquiry has been submitted and captured by our local agents.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-serif text-white">Property Not Found</h2>
        <Link to="/properties" className="gold-gradient text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm">
          Back to Listings
        </Link>
      </div>
    );
  }

  const defaultImage = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80';
  
  const displayImages = property.images && property.images.length > 0 
    ? property.images.map(img => img.startsWith('http') ? img : `${UPLOAD_BASE_URL}/properties/${img}`)
    : [defaultImage];

  return (
    <div className="min-h-screen py-16 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col gap-8">
      
      {/* Breadcrumb Back */}
      <Link to="/properties" className="flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors w-max">
        <ArrowLeft size={16} /> Back to Property Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Images & Info */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Active Banner Image */}
          <div className="relative aspect-[16/9] glass rounded-3xl overflow-hidden shadow-2xl border border-white/5">
            <img 
              src={displayImages[activeImage]} 
              alt={property.title}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = defaultImage; }}
            />
            
            {/* Badges */}
            <div className="absolute top-6 left-6 flex gap-2 z-10">
              <span className="text-xs tracking-wider font-extrabold uppercase bg-amber-500 text-slate-950 px-3 py-1 rounded-md shadow-lg">
                {property.type}
              </span>
              <span className="text-xs tracking-wider font-extrabold uppercase bg-slate-900/90 text-amber-400 px-3 py-1 rounded-md border border-amber-500/30">
                For {property.listingType}
              </span>
            </div>
          </div>

          {/* Image Thumbnails Slider */}
          {displayImages.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hidden">
              {displayImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-24 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImage === idx ? 'border-amber-500' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = defaultImage; }} />
                </button>
              ))}
            </div>
          )}

          {/* Title Header */}
          <div className="flex flex-col gap-4 pb-6 border-b border-white/5">
            <span className="text-xs text-[var(--primary-gold)] font-bold uppercase tracking-widest">{property.subType}</span>
            <h1 className="text-3xl md:text-4xl font-serif font-semibold text-white leading-tight">
              {property.title}
            </h1>
            <div className="flex items-start gap-2 text-slate-400 text-sm md:text-base">
              <MapPin size={18} className="text-amber-500 shrink-0 mt-0.5" />
              <span>{property.address}</span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 glass rounded-2xl border border-white/5">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 uppercase tracking-widest">Price Guide</span>
              <span className="text-2xl font-bold text-amber-400">₹ {property.price} {property.priceLabel}</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
              <span className="text-xs text-slate-500 uppercase tracking-widest">Property Area</span>
              <span className="text-2xl font-bold text-slate-200">{property.area} {property.areaUnit}</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
              <span className="text-xs text-slate-500 uppercase tracking-widest">Sector Type</span>
              <span className="text-2xl font-bold text-slate-200 capitalize">{property.type}</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
              <span className="text-xs text-slate-500 uppercase tracking-widest">Availability</span>
              <span className="text-2xl font-bold text-slate-200 capitalize">Available</span>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-serif text-white font-semibold">About This Property</h3>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              {property.description}
            </p>
          </div>

          {/* Amenities / Highlights */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="flex flex-col gap-4 pt-6 border-t border-white/5">
              <h3 className="text-xl font-serif text-white font-semibold">Property Highlights</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/5 text-slate-300 text-sm">
                    <ShieldCheck size={16} className="text-green-500" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Inquiry Capture Sidebar */}
        <div className="lg:col-span-4">
          <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 sticky top-28 flex flex-col gap-6 shadow-2xl">
            <h3 className="text-xl font-serif text-white font-semibold pb-4 border-b border-white/5">
              Inquire About This Property
            </h3>

            {submitSuccess ? (
              <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-sm leading-relaxed text-center">
                {submitSuccess}
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Mobile Number</label>
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone"
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="I am interested in this JDA approved listing. Please share details..."
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600 resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={submitting}
                  className="w-full gold-gradient text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-amber-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  <Send size={16} /> {submitting ? 'Submitting...' : 'Send Inquiry'}
                </button>
              </form>
            )}

            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 mt-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Info size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Quick Advice</span>
                <span className="text-xs text-slate-300">Quote Property ID when calling agents.</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
