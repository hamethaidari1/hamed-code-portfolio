import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Search, Filter, RefreshCw, ShoppingCart, DollarSign, Clock, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminOrdersPage = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    ordersToday: 0,
    pendingOrders: 0
  });

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payments/admin/orders`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setOrders(data.orders || []);
      
      // Calculate stats
      const totalRev = (data.orders || []).reduce((acc: number, order: any) => 
        order.status === 'completed' ? acc + Number(order.amount) : acc, 0
      );
      
      const today = new Date().toISOString().split('T')[0];
      const todayCount = (data.orders || []).filter((order: any) => 
        order.created_at.startsWith(today)
      ).length;
      
      const pendingCount = (data.orders || []).filter((order: any) => 
        order.status === 'pending'
      ).length;
      
      setStats({
        totalRevenue: totalRev,
        ordersToday: todayCount,
        pendingOrders: pendingCount
      });
      
    } catch (error) {
      console.error('Failed to fetch orders', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Orders Management</h1>
          <p className="text-white/40">Track and manage all project sales</p>
        </div>
        <button 
          onClick={fetchOrders}
          className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
        >
          <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 border border-white/10 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign size={48} />
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider">Total Revenue</h3>
            <p className="text-3xl font-bold text-green-400">${stats.totalRevenue.toFixed(2)}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 border border-white/10 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ShoppingCart size={48} />
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider">Orders Today</h3>
            <p className="text-3xl font-bold text-purple-400">{stats.ordersToday}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 border border-white/10 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Clock size={48} />
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider">Pending Orders</h3>
            <p className="text-3xl font-bold text-yellow-400">{stats.pendingOrders}</p>
          </div>
        </motion.div>
      </div>

      {/* Orders Table */}
      <div className="glass-card border border-white/10 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              placeholder="Search orders..." 
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-purple-500/50"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-colors">
            <Filter size={16} />
            Filter
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-white/40">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingCart size={48} className="text-white/10 mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">No Orders Found</h3>
            <p className="text-white/40 text-sm">No sales have been recorded yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">Buyer</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">Project</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-white/40">
                      #{order.id}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-sm">{order.username || 'Unknown User'}</div>
                        <div className="text-xs text-white/40">{order.buyer_email || order.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {order.project_title}
                    </td>
                    <td className="px-6 py-4 font-mono text-sm text-green-400">
                      ${order.amount}
                    </td>
                    <td className="px-6 py-4 text-sm text-white/40">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide border ${
                        order.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                        'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrdersPage;
