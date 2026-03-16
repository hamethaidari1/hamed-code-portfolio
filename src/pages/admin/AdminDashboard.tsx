import React, { useState, useEffect } from 'react';
import { 
  FolderKanban, 
  Star, 
  Clock, 
  ArrowUpRight, 
  Plus, 
  Eye, 
  CheckCircle2, 
  FileEdit,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    featured: 0,
    published: 0,
    draft: 0,
    lastUpdated: 'Never'
  });
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await projectsAPI.getAll({ status: 'all' }, token || undefined);
        const projects = data.projects || [];
        
        const featuredCount = projects.filter((p: any) => p.featured).length;
        const publishedCount = projects.filter((p: any) => p.status === 'published').length;
        const draftCount = projects.filter((p: any) => p.status === 'draft').length;
        
        // Get latest updated_at
        const latest = projects.reduce((acc: any, p: any) => {
          const date = new Date(p.updated_at);
          return date > acc ? date : acc;
        }, new Date(0));

        setStats({
          total: projects.length,
          featured: featuredCount,
          published: publishedCount,
          draft: draftCount,
          lastUpdated: projects.length > 0 ? latest.toLocaleDateString() : 'Never'
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [token]);

  const cards = [
    { 
      label: 'Total Projects', 
      value: stats.total, 
      icon: FolderKanban, 
      color: 'blue',
      trend: '+12%',
      bg: 'bg-blue-500/10',
      text: 'text-blue-500'
    },
    { 
      label: 'Featured Projects', 
      value: stats.featured, 
      icon: Star, 
      color: 'yellow',
      trend: '+2',
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-500'
    },
    { 
      label: 'Published / Draft', 
      value: `${stats.published} / ${stats.draft}`, 
      icon: CheckCircle2, 
      color: 'emerald',
      trend: '94%',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-500'
    },
    { 
      label: 'Last Updated', 
      value: stats.lastUpdated, 
      icon: Clock, 
      color: 'purple',
      trend: 'Today',
      bg: 'bg-purple-500/10',
      text: 'text-purple-500'
    },
  ];

  if (loading) {
    return <div className="animate-pulse space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1,2,3,4].map(i => <div key={i} className="h-32 bg-white/5 rounded-2xl" />)}
      </div>
      <div className="h-96 bg-white/5 rounded-2xl" />
    </div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-1">Dashboard</h1>
          <p className="text-white/40 text-sm">Welcome back to your project command center.</p>
        </div>
        <div className="flex gap-4">
          <Link 
            to="/admin/projects/new"
            className="flex items-center gap-2 bg-primary text-black px-6 py-2.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all"
          >
            <Plus size={18} />
            Add New Project
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#0a0f1e] border border-white/5 p-6 rounded-2xl group hover:border-primary/20 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.bg} ${card.text}`}>
                <card.icon size={24} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${card.bg} ${card.text}`}>
                {card.trend}
              </span>
            </div>
            <h3 className="text-white/40 text-sm font-medium mb-1">{card.label}</h3>
            <p className="text-2xl font-bold">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-[#0a0f1e] border border-white/5 p-8 rounded-2xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <ArrowUpRight className="text-primary" size={20} />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Link 
              to="/admin/projects"
              className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all group"
            >
              <FolderKanban size={32} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-bold">Manage Projects</span>
            </Link>
            <Link 
              to="/admin/projects/new"
              className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all group"
            >
              <Plus size={32} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-bold">New Project</span>
            </Link>
            <Link 
              to="/blog"
              className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all group"
            >
              <FileEdit size={32} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-bold">Edit Blog</span>
            </Link>
            <Link 
              to="/"
              className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-primary/30 transition-all group"
            >
              <Eye size={32} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <span className="font-bold">Preview Site</span>
            </Link>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-[#0a0f1e] border border-white/5 p-8 rounded-2xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <ShieldCheck className="text-primary" size={20} />
            Security & System
          </h3>
          <div className="space-y-4">
            {[
              { label: 'API Server', status: 'Online', color: 'text-emerald-500' },
              { label: 'Database Connection', status: 'Stable', color: 'text-emerald-500' },
              { label: 'Media Storage', status: '92% Free', color: 'text-blue-500' },
              { label: 'System Logs', status: 'No Alerts', color: 'text-emerald-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-white/60 font-medium">{item.label}</span>
                <span className={`font-bold ${item.color}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
