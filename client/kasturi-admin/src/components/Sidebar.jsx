import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutDashboard, Building2, HelpCircle, Users, LogOut } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('kasturiAdminAuth');
    navigate('/login');
  };

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Properties', icon: Building2, path: '/properties' },
    { name: 'Inquiries', icon: Users, path: '/inquiries' },
    { name: 'Testimonials', icon: HelpCircle, path: '/testimonials' }
  ];

  return (
    <aside className="w-64 bg-[#0e131f] border-r border-[var(--border-glass)] min-h-screen flex flex-col justify-between p-6 shrink-0">
      
      {/* Brand Logo */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1 pb-6 border-b border-white/5">
          <span className="text-xl font-bold font-serif tracking-wide text-gold-gradient">
            KASTURI
          </span>
          <span className="text-[10px] tracking-widest font-extrabold uppercase text-amber-500 font-mono">
            ADMIN PORTAL
          </span>
        </div>

        {/* Menu Log */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                isActive(item.path)
                  ? 'bg-amber-500/10 text-amber-400 border-l-2 border-amber-500'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Logout Action */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20"
      >
        <LogOut size={18} />
        <span>Exit Portal</span>
      </button>

    </aside>
  );
}
