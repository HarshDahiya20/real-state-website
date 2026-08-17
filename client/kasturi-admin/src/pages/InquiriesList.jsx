import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { Mail, Phone, Clock, MessageSquare, Trash2, CheckCircle2 } from 'lucide-react';

export default function InquiriesList() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock inquiries for fallback
  const mockInquiries = [
    {
      _id: '1',
      name: 'Dinesh Kumar Patwa',
      email: 'dinesh@patwa.com',
      phone: '9876543201',
      message: 'I want to purchase a JDA approved plot near Pal Road. My budget is 5 Cr. Please arrange direct meeting.',
      status: 'new',
      createdAt: new Date().toISOString()
    },
    {
      _id: '2',
      name: 'Sushil Surana',
      email: 'sushil@surana.com',
      phone: '9876543202',
      message: 'Interested in agricultural bigha land on Pali road highway. Please send map location.',
      status: 'read',
      createdAt: new Date(Date.now() - 3600000).toISOString()
    }
  ];

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/admin/inquiries/view`);
      if (res.data && res.data.success && res.data.data.length > 0) {
        setInquiries(res.data.data);
      } else {
        setInquiries(mockInquiries);
      }
    } catch (err) {
      console.warn('Backend offline. Displaying sandboxed inquiry records.');
      setInquiries(mockInquiries);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleChangeStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'new' ? 'read' : 'replied';
    try {
      const res = await axios.post(`${API_BASE_URL}/admin/inquiries/change-status`, {
        id,
        status: nextStatus
      });
      if (res.data && res.data.success) {
        fetchInquiries();
      }
    } catch (err) {
      // Local fallback
      setInquiries(prev => prev.map(inq => inq._id === id ? { ...inq, status: nextStatus } : inq));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead entry permanently?')) return;
    try {
      const res = await axios.post(`${API_BASE_URL}/admin/inquiries/delete`, { id });
      if (res.data && res.data.success) {
        fetchInquiries();
      }
    } catch (err) {
      // Local fallback
      setInquiries(prev => prev.filter(inq => inq._id !== id));
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif text-white font-semibold">Active Leads & Inquiries</h1>
        <p className="text-sm text-slate-400 mt-1">Review, coordinate, and mark client leads submitted from public site portal.</p>
      </div>

      {/* List */}
      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Lead Contact</th>
                <th>Message/Request Details</th>
                <th>Date Logged</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center text-slate-500 py-6">Retrieving leads log...</td>
                </tr>
              ) : inquiries.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center text-slate-500 py-6">No lead inquiries logged yet.</td>
                </tr>
              ) : (
                inquiries.map((inq) => (
                  <tr key={inq._id}>
                    <td>
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-slate-100">{inq.name}</span>
                        <a href={`tel:${inq.phone}`} className="text-xs text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1">
                          <Phone size={12} /> {inq.phone}
                        </a>
                        <a href={`mailto:${inq.email}`} className="text-xs text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1">
                          <Mail size={12} /> {inq.email}
                        </a>
                      </div>
                    </td>
                    <td className="max-w-md">
                      <div className="text-sm text-slate-300 leading-relaxed break-words">{inq.message}</div>
                      {inq.propertyId && (
                        <div className="mt-2 text-xs bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded w-max border border-amber-500/20 font-semibold uppercase tracking-wider">
                          Ref: {inq.propertyId.title || 'Property ID Listed'}
                        </div>
                      )}
                    </td>
                    <td className="text-xs text-slate-400">
                      {new Date(inq.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>
                      <span className={`text-[10px] tracking-wider font-extrabold uppercase px-2 py-0.5 rounded ${
                        inq.status === 'new' 
                          ? 'bg-red-500/10 text-red-400' 
                          : inq.status === 'read'
                          ? 'bg-blue-500/10 text-blue-400'
                          : 'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {inq.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        {inq.status !== 'replied' && (
                          <button 
                            onClick={() => handleChangeStatus(inq._id, inq.status)}
                            className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-amber-500/20 text-slate-300 hover:text-amber-400 flex items-center justify-center transition-all"
                            title={inq.status === 'new' ? 'Mark as Read' : 'Mark as Replied'}
                          >
                            <CheckCircle2 size={14} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(inq._id)}
                          className="w-9 h-9 rounded-xl bg-red-500/5 border border-red-500/5 hover:border-red-500/20 text-red-400 flex items-center justify-center transition-all"
                          title="Delete Lead permanently"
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
