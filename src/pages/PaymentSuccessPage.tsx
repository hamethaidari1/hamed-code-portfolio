import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, ArrowRight, Package } from 'lucide-react';
import Navbar from '../components/Navbar';

const PaymentSuccessPage = () => {
  const { state } = useLocation();
  const project = state?.project;
  const orderID = state?.orderID;

  return (
    <div className="min-h-screen bg-[#060a16] text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-20 px-4 flex items-center justify-center min-h-[80vh]">
        <div className="max-w-lg w-full">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-8 border border-green-500/20 text-center space-y-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-400"></div>
            
            <div className="relative">
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 size={48} className="text-green-500" />
              </div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="absolute -right-2 -top-2"
              >
                <span className="text-4xl">🎉</span>
              </motion.div>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-white">Payment Successful!</h1>
              <p className="text-white/60">Thank you for your purchase.</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10 text-left space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Order ID</span>
                <span className="font-mono text-white/80">{orderID || '#ORD-882910'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Project</span>
                <span className="font-medium text-white">{project?.title || 'Premium Project'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Amount Paid</span>
                <span className="font-bold text-green-400">${project?.price} USD</span>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => window.open(project?.github_url || project?.live_url, '_blank')}
                className="w-full py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-900/20"
              >
                <Download size={18} />
                Download Project Files
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <Link 
                  to="/dashboard"
                  className="py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all"
                >
                  <Package size={16} />
                  My Orders
                </Link>
                <Link 
                  to="/"
                  className="py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all"
                >
                  Back to Home
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default PaymentSuccessPage;
