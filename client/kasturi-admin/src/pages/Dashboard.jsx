import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { LayoutDashboard, Building2, Users, FileText, CheckCircle, Clock } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProperties: 4,
    totalInquiries: 2,
    newInquiries: 1,
    totalTestimonials: 2
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock inquiries log for fallback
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

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const statsRes = await axios.get(`${API_BASE_URL}/admin/stats`);
        if (statsRes.data && statsRes.data.success) {
          setStats(statsRes.data.data);
        }
      } catch (err) {
        console.warn('Backend server offline. Reverting to sandbox state dashboard stats.');
      }

      try {
        const inquiriesRes = await axios.get(`${API_BASE_URL}/admin/inquiries/view`);
        if (inquiriesRes.data && inquiriesRes.data.success) {
          setRecentInquiries(inquiriesRes.data.data.slice(0, 5));
        } else {
          setRecentInquiries(mockInquiries);
        }
      } catch (err) {
        setRecentInquiries(mockInquiries);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const statCards = [
    { name: 'Total properties', count: stats.totalProperties, icon: Building2, color: 'text-amber-500 bg-amber-500/10' },
    { name: 'All Leads Logged', count: stats.totalInquiries, icon: Users, color: 'text-emerald-500 bg-emerald-500/10' },
    { name: 'New Unread Leads', count: stats.newInquiries, icon: Clock, color: 'text-red-500 bg-red-500/10 animate-pulse' },
    { name: 'Customer Reviews', count: stats.totalTestimonials, icon: FileText, color: 'text-blue-500 bg-blue-500/10' }
  ];

  return (
    <div className="flex flex-col gap-8 w-full">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif text-white font-semibold">Welcome back, Admin</h1>
        <p className="text-sm text-slate-400 mt-1">Here is a quick overview of Kasturi Properties state registers.</p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((c) => (
          <div key={c.name} className="glass p-6 rounded-3xl border border-white/5 flex justify-between items-center">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{c.name}</span>
              <span className="text-3xl font-bold text-white font-serif">{c.count}</span>
            </div>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${c.color}`}>
              <c.icon size={22} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Inquiries List */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-serif text-slate-200 font-semibold">Latest Active Leads Log</h2>
        
        <div className="glass rounded-3xl border border-white/5 overflow-hidden">
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Lead Name</th>
                  <th>Contact Info</th>
                  <th>Message Body</th>
                  <th>Log Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center text-slate-500 py-6">Analyzing database registries...</td>
                  </tr>
                ) : recentInquiries.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-slate-500 py-6">No recent inquiries found.</td>
                  </tr>
                ) : (
                  recentInquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td className="font-semibold text-slate-100">{inq.name}</td>
                      <td>
                        <div className="flex flex-col text-xs text-slate-400">
                          <span>{inq.phone}</span>
                          <span>{inq.email}</span>
                        </div>
                      </td>
                      <td className="max-w-xs truncate text-slate-300">{inq.message}</td>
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
                            : 'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {inq.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}
