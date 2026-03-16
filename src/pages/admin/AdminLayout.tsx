import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  ShieldCheck, 
  FileText, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  ChevronRight, 
  ExternalLink, 
  Search,
  ShoppingCart
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: FolderKanban, label: 'Projects', href: '/admin/projects' },
  { icon: ShoppingCart, label: 'Orders', href: '/admin/orders' },
  { icon: ShieldCheck, label: 'Security Tools', href: '/admin/security', comingSoon: true },
  { icon: FileText, label: 'Blog Posts', href: '/admin/blog', comingSoon: true },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#050810] text-white flex">
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-[#0a0f1e] border-r border-white/5 transition-all duration-300 flex flex-col z-50`}
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && (
            <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <span className="text-primary">ADMIN</span>
              <span>PANEL</span>
            </Link>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.label}
                to={item.comingSoon ? '#' : item.href}
                className={`
                  flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative
                  ${isActive ? 'bg-primary/10 text-primary' : 'text-white/60 hover:text-white hover:bg-white/5'}
                  ${item.comingSoon ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <item.icon size={20} />
                {sidebarOpen && (
                  <div className="flex-1 flex items-center justify-between">
                    <span className="font-medium">{item.label}</span>
                    {item.comingSoon && (
                      <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full">Soon</span>
                    )}
                    {isActive && <ChevronRight size={14} />}
                  </div>
                )}
                {!sidebarOpen && (
                  <div className="absolute left-full ml-4 px-3 py-1 bg-white text-black rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100]">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all group relative"
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium">Logout</span>}
            {!sidebarOpen && (
              <div className="absolute left-full ml-4 px-3 py-1 bg-red-500 text-white rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100]">
                Logout
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-[#0a0f1e]/50 backdrop-blur-xl border-b border-white/5 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
              <input 
                type="text" 
                placeholder="Search everything..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link 
              to="/" 
              target="_blank"
              className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
            >
              <ExternalLink size={16} />
              <span>View Site</span>
            </Link>
            
            <button className="relative p-2 text-white/60 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#0a0f1e]" />
            </button>

            <div className="h-8 w-px bg-white/10" />

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">{user?.username}</p>
                <p className="text-[10px] text-primary uppercase tracking-widest font-mono">System Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-bold text-primary">
                {user?.username?.substring(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Breadcrumbs & Page Content */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs text-white/40 mb-2">
              <Link to="/admin" className="hover:text-white">Admin</Link>
              <ChevronRight size={10} />
              <span className="text-white/80 capitalize">
                {location.pathname.split('/').filter(Boolean).slice(1).join(' / ') || 'Dashboard'}
              </span>
            </div>
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
