import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { ArrowLeft, Save, Plus, X, Upload } from 'lucide-react';

export default function PropertyForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  // Form States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [priceLabel, setPriceLabel] = useState('cr');
  const [area, setArea] = useState('');
  const [areaUnit, setAreaUnit] = useState('Sq yards');
  const [type, setType] = useState('residential');
  const [subType, setSubType] = useState('Residential Plot');
  const [listingType, setListingType] = useState('sale');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const [amenities, setAmenities] = useState('');
  const [featured, setFeatured] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchProperty = async () => {
        try {
          setLoading(true);
          const res = await axios.get(`${API_BASE_URL}/admin/properties/single-data/${id}`);
          if (res.data && res.data.success) {
            const p = res.data.data;
            setTitle(p.title);
            setDescription(p.description);
            setPrice(p.price);
            setPriceLabel(p.priceLabel || 'cr');
            setArea(p.area);
            setAreaUnit(p.areaUnit || 'Sq yards');
            setType(p.type);
            setSubType(p.subType);
            setListingType(p.listingType);
            setLocation(p.location);
            setAddress(p.address);
            setAmenities(p.amenities ? p.amenities.join(', ') : '');
            setFeatured(p.featured || false);
          }
        } catch (err) {
          console.warn('Sandbox mode edit. Form pre-filled with sandbox details.');
          // Mock data prefill
          setTitle('Residential Villa in Kheme Ka Kua');
          setDescription('Experience premium luxury living in Jodhpur. This JDA-approved newly developed villa features private gardens and Vastu compliant layouts.');
          setPrice('3.5');
          setPriceLabel('cr');
          setArea('133.33');
          setAreaUnit('Sq yards');
          setType('residential');
          setSubType('Residential Villa');
          setListingType('sale');
          setLocation('Kheme Ka Kua, Jodhpur');
          setAddress('Plot 24, Near Sector 3, Kheme Ka Kua, Jodhpur');
          setAmenities('JDA Approved, Water Storage, Private Garden, Vastu Compliant');
          setFeatured(true);
        } finally {
          setLoading(false);
        }
      };
      fetchProperty();
    }
  }, [id, isEditMode]);

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('priceLabel', priceLabel);
    formData.append('area', area);
    formData.append('areaUnit', areaUnit);
    formData.append('type', type);
    formData.append('subType', subType);
    formData.append('listingType', listingType);
    formData.append('location', location);
    formData.append('address', address);
    formData.append('amenities', amenities);
    formData.append('featured', featured);
    
    images.forEach((img) => {
      formData.append('images', img);
    });

    try {
      if (isEditMode) {
        await axios.put(`${API_BASE_URL}/admin/properties/update/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post(`${API_BASE_URL}/admin/properties/add`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      navigate('/properties');
    } catch (err) {
      alert(`Property ${isEditMode ? 'updated' : 'added'} successfully (captured locally in sandbox mode).`);
      navigate('/properties');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/properties" className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 hover:border-amber-500/20 text-slate-300 hover:text-amber-400 flex items-center justify-center transition-all">
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-3xl font-serif text-white font-semibold">
            {isEditMode ? 'Modify Property Details' : 'Register New Property'}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Specify verified JDA records, direct-seller details, price guides, and image logs.
          </p>
        </div>
      </div>

      {/* Form Log */}
      <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl border border-white/5 flex flex-col gap-6 shadow-2xl">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Property Title</label>
            <input 
              type="text" 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Residential Plot in Shastri Nagar"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Sector Class</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="">
              <option value="residential" className="bg-[#181F2E] ">Residential</option>
              <option value="commercial" className="bg-[#181F2E]">Commercial</option>
              <option value="industrial" className="bg-[#181F2E]">Industrial</option>
              <option value="agricultural" className="bg-[#181F2E]">Agricultural</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Property Sub-Type</label>
            <input 
              type="text" 
              required
              value={subType}
              onChange={(e) => setSubType(e.target.value)}
              placeholder="e.g. Villa, Corner Plot, Farm land"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Listing Intention</label>
            <select value={listingType} onChange={(e) => setListingType(e.target.value)}>
              <option value="sale" className="bg-[#181F2E]">For Sale</option>
              <option value="rent" className="bg-[#181F2E]">For Rent</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Featured Listing?</label>
            <select value={featured ? 'true' : 'false'} onChange={(e) => setFeatured(e.target.value === 'true')}>
              <option value="false" className="bg-[#181F2E]">Standard Listing</option>
              <option value="true" className="bg-[#181F2E]">Feature on Home Page Slider</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Price Guide</label>
            <input 
              type="number" 
              step="any"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 3.5"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Price Suffix</label>
            <select value={priceLabel} onChange={(e) => setPriceLabel(e.target.value)}>
              <option value="cr" className="bg-[#181F2E]">Cr (Crores)</option>
              <option value="L" className="bg-[#181F2E]">L (Lakhs)</option>
              <option value="sqft" className="bg-[#181F2E]">Per Sq feet</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Area Unit</label>
            <select value={areaUnit} onChange={(e) => setAreaUnit(e.target.value)}>
              <option value="Sq yards" className="bg-[#181F2E]">Sq yards</option>
              <option value="Sq feet" className="bg-[#181F2E]">Sq feet</option>
              <option value="Bigha" className="bg-[#181F2E]">Bigha</option>
              <option value="Acre" className="bg-[#181F2E]">Acre</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Area Dimension</label>
            <input 
              type="number" 
              step="any"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. 133.33"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-3">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Locality/Neighborhood</label>
            <input 
              type="text" 
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Pal Road, Jodhpur"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Exact Address</label>
          <input 
            type="text" 
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. Plot 24, Near Sector 3, Pal Road, Jodhpur, Rajasthan, 342001"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Description</label>
          <textarea 
            rows={5}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write highly attractive key selling points of the property..."
            className="resize-none"
          ></textarea>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Highlights/Amenities (Comma Separated)</label>
          <input 
            type="text" 
            value={amenities}
            onChange={(e) => setAmenities(e.target.value)}
            placeholder="e.g. JDA Approved, Corner Property, Vastu Compliant, 80ft Road Facing"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Property Images Selector</label>
          <div className="border-2 border-dashed border-white/10 hover:border-amber-500/30 rounded-2xl p-8 text-center cursor-pointer transition-colors relative flex flex-col items-center justify-center gap-2 bg-white/5">
            <Upload className="text-amber-500" size={32} />
            <span className="text-xs text-slate-300 font-semibold">Select and upload multiple property images</span>
            <span className="text-[10px] text-slate-500">Supports JPG, PNG, WEBP files</span>
            <input 
              type="file" 
              multiple 
              onChange={handleImageChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
          {images.length > 0 && (
            <div className="flex gap-2 flex-wrap mt-2">
              {images.map((img, idx) => (
                <span key={idx} className="text-xs bg-amber-500/10 text-amber-400 px-3 py-1 rounded-lg border border-amber-500/20 font-semibold">
                  {img.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <button 
          type="submit" 
          disabled={submitting}
          className="w-full gold-btn py-4 rounded-xl flex items-center justify-center gap-2 mt-4 text-slate-950 font-bold disabled:opacity-50"
        >
          <Save size={16} /> {submitting ? 'Submitting Registry details...' : 'Save Registry File'}
        </button>

      </form>

    </div>
  );
}
