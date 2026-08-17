import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { Plus, Edit2, Trash2, ShieldCheck, ToggleLeft, ToggleRight, Building } from 'lucide-react';

export default function PropertiesList() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Mock properties for elegant fallback
  // const mockProperties = [
  //   {
  //     _id: '1',
  //     title: 'Residential Villa in Kheme Ka Kua',
  //     price: 3.5,
  //     priceLabel: 'cr',
  //     area: 133.33,
  //     areaUnit: 'Sq yards',
  //     type: 'residential',
  //     subType: 'Residential Villa',
  //     isActive: true
  //   },
  //   {
  //     _id: '2',
  //     title: 'Residential Plot in Shastri Nagar',
  //     price: 12.0,
  //     priceLabel: 'cr',
  //     area: 600.0,
  //     areaUnit: 'Sq yards',
  //     type: 'residential',
  //     subType: 'Residential Plot',
  //     isActive: true
  //   },
  //   {
  //     _id: '3',
  //     title: 'Agricultural Land in Pali Road',
  //     price: 90.0,
  //     priceLabel: 'cr',
  //     area: 36.0,
  //     areaUnit: 'Bigha',
  //     type: 'agricultural',
  //     subType: 'Agricultural Land',
  //     isActive: true
  //   }
  // ];

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/admin/properties/view`);
      if (res.data && res.data.success && res.data.data.length > 0) {
        setProperties(res.data.data);
       } // else {
      //   setProperties(mockProperties);
      // }
    } catch (err) {
      console.warn('Backend server offline. Reverting to sandbox state properties list.');
      // setProperties(mockProperties);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/admin/properties/change-status`, {
        id,
        isActive: !currentStatus
      });
      if (res.data && res.data.success) {
        fetchProperties();
      }
    } catch (err) {
      // Local fallback edit
      setProperties(prev => prev.map(p => p._id === id ? { ...p, isActive: !p.isActive } : p));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;

    try {
      const res = await axios.post(`${API_BASE_URL}/admin/properties/delete`, { id });
      if (res.data && res.data.success) {
        fetchProperties();
      }
    } catch (err) {
      // Local fallback delete
      setProperties(prev => prev.filter(p => p._id !== id));
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif text-white font-semibold">Properties List</h1>
          <p className="text-sm text-slate-400 mt-1">Manage, edit, or append new real estate listings to Kasturi Properties index.</p>
        </div>
        <Link 
          to="/properties/add" 
          className="gold-btn px-5 py-3 rounded-xl text-sm flex items-center gap-2 hover:scale-105 transition-all"
        >
          <Plus size={16} /> Add Property
        </Link>
      </div>

      {/* List logs */}
      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Property Title</th>
                <th>Sector Type</th>
                <th>Sub-Type</th>
                <th>Price Guide</th>
                <th>Area Spec</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center text-slate-500 py-6">Analyzing property records...</td>
                </tr>
              ) : properties.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-slate-500 py-6">No properties listed. Click Add Property to begin.</td>
                </tr>
              ) : (
                properties.map((p) => (
                  <tr key={p._id}>
                    <td className="font-semibold text-slate-100 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                        <Building size={16} />
                      </div>
                      <span>{p.title}</span>
                    </td>
                    <td className="capitalize text-slate-300">{p.type}</td>
                    <td className="text-slate-300">{p.subType}</td>
                    <td className="font-semibold text-amber-400">₹ {p.price} {p.priceLabel}</td>
                    <td className="text-slate-300">{p.area} {p.areaUnit}</td>
                    <td>
                      <button 
                        onClick={() => handleToggleStatus(p._id, p.isActive)}
                        className="flex items-center gap-1.5 focus:outline-none transition-colors"
                      >
                        {p.isActive ? (
                          <span className="flex items-center gap-1 text-xs text-emerald-400 font-bold">
                            <ToggleRight size={24} className="text-emerald-500" /> Active
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs text-slate-500 font-bold">
                            <ToggleLeft size={24} className="text-slate-500" /> Hidden
                          </span>
                        )}
                      </button>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => navigate(`/properties/edit/${p._id}`)}
                          className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-amber-500/20 text-slate-300 hover:text-amber-400 flex items-center justify-center transition-all"
                          title="Edit Property"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => handleDelete(p._id)}
                          className="w-9 h-9 rounded-xl bg-red-500/5 border border-red-500/5 hover:border-red-500/20 text-red-400 flex items-center justify-center transition-all"
                          title="Delete Property"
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

    </div>
  );
}
