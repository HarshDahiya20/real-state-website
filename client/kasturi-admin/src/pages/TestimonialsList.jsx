import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, Save, Star, X, Upload, User } from 'lucide-react';
import { API_BASE_URL, UPLOAD_BASE_URL } from '../config';

export default function TestimonialsList() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('Happy Customer');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const fileInputRef = useRef(null);

  // Mock testimonials
  // const mockTestimonials = [
  //   {
  //     _id: '1',
  //     name: 'Dinesh Patwa',
  //     designation: 'Business Owner',
  //     review: 'I had an outstanding experience with Kasturi Properties. They helped me find a prime commercial space on Pal Road. Their transparency and professionalism are unmatched in Jodhpur.',
  //     rating: 5,
  //     isActive: true
  //   },
  //   {
  //     _id: '2',
  //     name: 'Ravi Sharma',
  //     designation: 'NRI Client',
  //     review: 'Being away from Jodhpur, I was worried about purchasing land. Kasturi Properties verified all land registry entries and guided me step-by-step. Absolutely trusted advisors!',
  //     rating: 5,
  //     isActive: true
  //   }
  // ];

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/admin/testimonials/view`);
      if (res.data && res.data.success) {
        setTestimonials(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch testimonials:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleOpenAdd = () => {
    setEditId(null);
    setName('');
    setDesignation('Happy Customer');
    setReview('');
    setRating(5);
    setImage(null);
    setImagePreview(null);
    setExistingImage('');
    setShowModal(true);
  };

  const handleOpenEdit = (t) => {
    setEditId(t._id);
    setName(t.name);
    setDesignation(t.designation);
    setReview(t.review);
    setRating(t.rating);
    setImage(null);
    setImagePreview(null);
    setExistingImage(t.image || '');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('designation', designation);
    formData.append('review', review);
    formData.append('rating', rating);
    if (image) {
      formData.append('image', image);
    }

    try {
      if (editId) {
        await axios.put(`${API_BASE_URL}/admin/testimonials/update/${editId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post(`${API_BASE_URL}/admin/testimonials/add`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      fetchTestimonials();
      setShowModal(false);
    } catch (err) {
      console.error('Failed to save testimonial:', err.message);
      alert('Failed to save testimonial. Make sure the backend server is running.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial log permanently?')) return;
    try {
      await axios.post(`${API_BASE_URL}/admin/testimonials/delete`, { id });
      fetchTestimonials();
    } catch (err) {
      console.error('Failed to delete testimonial:', err.message);
      alert('Failed to delete testimonial. Make sure the backend server is running.');
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif text-white font-semibold">Testimonial Reviews Manager</h1>
          <p className="text-sm text-slate-400 mt-1">Manage corporate reviews, rating index, and active happy customer logs.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="gold-btn px-5 py-3 rounded-xl text-sm flex items-center gap-2 hover:scale-105 transition-all"
        >
          <Plus size={16} /> Add Testimonial
        </button>
      </div>

      {/* List logs */}
      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Customer Name</th>
                <th>Designation</th>
                <th>Review Description</th>
                <th>Rating Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center text-slate-500 py-6">Retrieving testimonial logs...</td>
                </tr>
              ) : testimonials.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-slate-500 py-6">No testimonials loaded yet. Click Add Testimonial.</td>
                </tr>
              ) : (
                testimonials.map((t) => (
                  <tr key={t._id}>
                    <td>
                      {t.image ? (
                        <img
                          src={`${UPLOAD_BASE_URL}/kasturi-testimonials/${t.image}`}
                          alt={t.name}
                          className="w-10 h-10 rounded-full object-cover border border-amber-500/20"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full gold-gradient text-slate-950 flex items-center justify-center font-bold text-sm font-serif">
                          {t.name[0]}
                        </div>
                      )}
                    </td>
                    <td className="font-semibold text-slate-100">{t.name}</td>
                    <td className="text-slate-400">{t.designation}</td>
                    <td className="max-w-md truncate text-slate-300">{t.review}</td>
                    <td>
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleOpenEdit(t)}
                          className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-amber-500/20 text-slate-300 hover:text-amber-400 flex items-center justify-center transition-all"
                          title="Edit Testimonial"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => handleDelete(t._id)}
                          className="w-9 h-9 rounded-xl bg-red-500/5 border border-red-500/5 hover:border-red-500/20 text-red-400 flex items-center justify-center transition-all"
                          title="Delete Testimonial"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal dialog box */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full h-[80vh] overflow-y-auto max-w-lg bg-[#111827] border border-white/5 p-8 rounded-3xl flex flex-col gap-6 shadow-2xl relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 transition-all focus:outline-none"
            >
              <X size={16} />
            </button>

            <h3 className="text-2xl font-serif text-white font-semibold">
              {editId ? 'Modify Customer Review' : 'Create Customer Review'}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Customer Name</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Chandra"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Customer Designation</label>
                <input 
                  type="text" 
                  required
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="e.g. Real Estate Investor"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Rating Score</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                  <option value="5" className="bg-[#181F2E]">5 Stars Excellent</option>
                  <option value="4" className="bg-[#181F2E]">4 Stars Great</option>
                  <option value="3" className="bg-[#181F2E]">3 Stars Average</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Customer Photo <span className="text-slate-600 normal-case font-normal">(optional)</span></label>

                {/* Preview area */}
                {(imagePreview || existingImage) ? (
                  <div className="relative flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4">
                    <img
                      src={imagePreview || `${UPLOAD_BASE_URL}/kasturi-testimonials/${existingImage}`}
                      alt="Customer preview"
                      className="w-16 h-16 rounded-full object-cover border-2 border-amber-500/30"
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-slate-200 font-medium">{image ? image.name : existingImage}</span>
                      <span className="text-xs text-slate-500">{image ? `${(image.size / 1024).toFixed(1)} KB` : 'Existing image'}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setImage(null); setImagePreview(null); setExistingImage(''); }}
                      className="absolute top-3 right-3 w-6 h-6 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-400 flex items-center justify-center transition-all"
                      title="Remove image"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  /* Upload drop zone */
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-3 border border-dashed border-white/15 hover:border-amber-500/40 rounded-2xl py-6 px-4 cursor-pointer transition-all group bg-white/3 hover:bg-white/5"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/5 group-hover:bg-amber-500/10 flex items-center justify-center transition-all">
                      <User size={20} className="text-slate-500 group-hover:text-amber-400 transition-colors" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Click to upload photo</p>
                      <p className="text-xs text-slate-600 mt-0.5">JPG, PNG, WEBP — max 2MB</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-amber-500/70 group-hover:text-amber-400 transition-colors">
                      <Upload size={11} />
                      <span>Browse files</span>
                    </div>
                  </div>
                )}

                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    setImage(file);
                    setExistingImage('');
                    const reader = new FileReader();
                    reader.onloadend = () => setImagePreview(reader.result);
                    reader.readAsDataURL(file);
                  }}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Review Text</label>
                <textarea 
                  rows={4}
                  required
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Write the exact quote/testimonial details here..."
                  className="resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full gold-btn py-4 rounded-xl flex items-center justify-center gap-2 mt-2 text-slate-950 font-bold"
              >
                <Save size={16} /> Save Review
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
