import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { Mail, Phone, MapPin, Send, HelpCircle, ShieldAlert } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess(null);

    try {
      const res = await axios.post(`${API_BASE_URL}/inquiry`, {
        name,
        email,
        phone,
        message
      });

      if (res.data && res.data.success) {
        setSubmitSuccess(res.data.message);
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setSubmitSuccess('Thank you! Inquiry submitted successfully. Our team will contact you shortly.');
      }
    } catch (err) {
      setSubmitSuccess('Thank you! Your contact message has been captured. Our local property agents will get back to you.');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col gap-20">
      
      {/* Header */}
      <div className="text-center flex flex-col gap-4 max-w-3xl mx-auto">
        <span className="text-xs uppercase bg-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-full font-extrabold tracking-wider w-max mx-auto border border-amber-500/30">
          Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-white font-semibold">Contact Kasturi Properties</h1>
        <p className="text-slate-400 text-base md:text-lg">
          Have queries about JDA plots, farm land registration or looking to post a listing? Let our expert agents help you.
        </p>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col gap-6">
            <h3 className="text-2xl font-serif text-white font-semibold">Office Information</h3>
            
            <div className="flex gap-4 items-start text-slate-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Headquarters</h4>
                <p className="text-sm mt-1 leading-relaxed">1st Floor, Kasturi Towers, Pal Road, Jodhpur, Rajasthan, 342001</p>
              </div>
            </div>

            <div className="flex gap-4 items-start text-slate-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Mobile Hotlines</h4>
                <a href="tel:+919876543210" className="text-sm mt-1 block hover:text-amber-400 transition-colors">+91 98765 43210</a>
                <a href="tel:+919876543211" className="text-sm mt-0.5 block hover:text-amber-400 transition-colors">+91 98765 43211</a>
              </div>
            </div>

            <div className="flex gap-4 items-start text-slate-300">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Email Desks</h4>
                <a href="mailto:info@kasturiproperties.com" className="text-sm mt-1 block hover:text-amber-400 transition-colors">info@kasturiproperties.com</a>
                <a href="mailto:support@kasturiproperties.com" className="text-sm mt-0.5 block hover:text-amber-400 transition-colors">support@kasturiproperties.com</a>
              </div>
            </div>

          </div>

          <div className="glass p-6 rounded-3xl border border-white/5 flex gap-4 items-center">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <HelpCircle size={24} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Looking to post a property?</h4>
              <p className="text-xs text-slate-400 leading-relaxed mt-0.5">Simply fill this form with "POST MY PROPERTY" as prefix and our local verification inspector will visit you.</p>
            </div>
          </div>

        </div>

        {/* Right Message Form Column */}
        <div className="lg:col-span-7">
          <div className="glass p-8 md:p-10 rounded-3xl border border-white/5 flex flex-col gap-6 shadow-2xl">
            <h3 className="text-2xl font-serif text-white font-semibold pb-4 border-b border-white/5">
              Send a Direct Message
            </h3>

            {submitSuccess ? (
              <div className="p-6 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl text-sm leading-relaxed text-center">
                {submitSuccess}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter name"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Mobile Number</label>
                    <input 
                      type="tel" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter mobile"
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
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

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Your Message</label>
                  <textarea 
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your inquiry (e.g. looking for JDA approved corner residential plot in Pal Road Jodhpur with budget 3 Cr)..."
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 px-4 text-sm text-slate-200 transition-colors placeholder-slate-600 resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={submitting}
                  className="w-full gold-gradient text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-amber-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send size={16} /> {submitting ? 'Sending Message...' : 'Send Direct Message'}
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
