import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';

const PaymentCancelPage = () => {
  return (
    <div className="min-h-screen bg-[#060a16] text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      <Navbar />
      
      <main className="relative z-10 pt-32 pb-20 px-4 flex items-center justify-center min-h-[80vh]">
        <div className="max-w-md w-full">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-8 border border-red-500/20 text-center space-y-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
            
            <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <XCircle size={48} className="text-red-500" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-white">Payment Cancelled</h1>
              <p className="text-white/60">Your payment process was cancelled. No charges were made.</p>
            </div>

            <div className="space-y-3 pt-4">
              <button 
                onClick={() => window.history.back()}
                className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                <RefreshCw size={18} />
                Try Again
              </button>
              
              <Link 
                to="/"
                className="w-full py-3 bg-transparent text-white/40 hover:text-white text-sm font-medium flex items-center justify-center gap-2 transition-all"
              >
                <ArrowLeft size={16} />
                Return to Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default PaymentCancelPage;
