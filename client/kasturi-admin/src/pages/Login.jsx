import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Pre-configured admin credential validation
    if (username.trim() === 'admin' && password.trim() === 'admin123') {
      setTimeout(() => {
        localStorage.setItem('kasturiAdminAuth', 'authenticated');
        navigate('/dashboard');
      }, 500);
    } else {
      setTimeout(() => {
        setError('Invalid admin credentials. Please enter username admin and password admin123');
        setLoading(false);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b13] flex items-center justify-center p-6">
      
      <div className="w-full max-w-md bg-[#111827] border border-white/5 p-8 md:p-10 rounded-3xl shadow-2xl flex flex-col gap-6">
        
        {/* Brand */}
        <div className="text-center flex flex-col gap-1 pb-4 border-b border-white/5">
          <span className="text-2xl font-bold font-serif tracking-wider text-gold-gradient">
            KASTURI PROPERTIES
          </span>
          <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold font-mono">
            Secure Admin Gateway
          </span>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex gap-2 items-start leading-relaxed">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Admin Username</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username (admin)"
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 pl-12 pr-4 text-sm transition-colors text-slate-200"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider pl-1">Gateway Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (admin123)"
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-xl py-3 pl-12 pr-4 text-sm transition-colors text-slate-200"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full gold-gradient text-slate-950 font-bold py-4 rounded-xl shadow-lg shadow-amber-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
          >
            {loading ? 'Authorizing Portal...' : 'Open Portal'}
          </button>
        </form>

        <div className="text-center text-[10px] text-slate-500 font-semibold font-mono leading-relaxed mt-2">
          Note: Use admin / admin123 to authenticate sandbox.
        </div>

      </div>

    </div>
  );
}
