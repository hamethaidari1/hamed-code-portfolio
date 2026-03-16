import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Check, Lock, AlertCircle, Loader2 } from 'lucide-react';
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const ProjectPurchasePage = () => {
  const { state } = useLocation();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const project = state?.project;
  const [error, setError] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#060a16] text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Link to="/" className="text-primary hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login if not authenticated
    return (
      <div className="min-h-screen bg-[#060a16] text-white flex items-center justify-center">
        <div className="glass-card p-8 border border-white/10 max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
            <Lock size={32} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Login Required</h2>
          <p className="text-white/60">Please login to purchase <span className="text-white font-medium">{project.title}</span>.</p>
          <div className="flex gap-4">
            <Link 
              to="/login" 
              state={{ from: { pathname: `/projects/${project.id}/purchase` }, project }}
              className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold"
            >
              Login
            </Link>
            <Link 
              to="/register"
              state={{ from: { pathname: `/projects/${project.id}/purchase` }, project }}
              className="flex-1 py-3 bg-primary text-black rounded-xl hover:opacity-90 transition-all font-bold"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060a16] text-white">
      <Navbar />
      
      <main className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={18} />
            Back to Projects
          </Link>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Order Summary */}
            <div className="space-y-6">
              <h1 className="text-3xl font-bold">Order Summary</h1>
              
              <div className="glass-card p-6 border border-white/10 space-y-6">
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                    <img 
                      src={(project.image_url || project.images?.[0])?.startsWith('http') ? (project.image_url || project.images?.[0]) : `${import.meta.env.VITE_API_URL}${project.image_url || project.images?.[0]}`} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{project.title}</h3>
                    <p className="text-sm text-white/60 line-clamp-2">{project.short_description}</p>
                    <div className="flex gap-2 mt-2">
                      {project.tech_stack?.slice(0, 3).map((tech: string) => (
                        <span key={tech} className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/40">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Item Price</span>
                    <span>${project.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Processing Fee</span>
                    <span>$0.00</span>
                  </div>
                  <div className="h-px bg-white/10 my-2" />
                  <div className="flex justify-between text-xl font-bold text-primary">
                    <span>Total</span>
                    <span>${project.price} USD</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 text-sm text-white/40">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-green-500" />
                  Secure Payment
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-500" />
                  Instant Download
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Payment Method</h2>
              
              <div className="glass-card p-8 border border-white/10 space-y-6">
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-center gap-3">
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}

                <div className="relative z-0">
                  <PayPalScriptProvider options={{ 
                    "clientId": "sb", // Using sandbox client ID for dev, should be env var
                    currency: "USD",
                    intent: "capture"
                  }}>
                    <PayPalButtons 
                      style={{ 
                        layout: 'vertical', 
                        color: 'gold', 
                        shape: 'rect', 
                        label: 'pay',
                        height: 48
                      }} 
                      createOrder={async (data, actions) => {
                        try {
                          const res = await fetch(
                            `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payments/create-order`,
                            {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                              },
                              body: JSON.stringify({
                                project_id: project.id,
                                amount: project.price
                              })
                            }
                          );
                          
                          const orderData = await res.json();
                          
                          if (orderData.error) {
                            throw new Error(orderData.error);
                          }
                          
                          return orderData.orderID;
                        } catch (err: any) {
                          setError(err.message || "Failed to create order");
                          throw err;
                        }
                      }}
                      onApprove={async (data, actions) => {
                        try {
                          const res = await fetch(
                            `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payments/capture-order`,
                            {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                              },
                              body: JSON.stringify({
                                orderID: data.orderID
                              })
                            }
                          );
                          
                          const result = await res.json();
                          
                          if (result.error) {
                            throw new Error(result.error);
                          }
                          
                          if (result.success) {
                            navigate('/payment/success', {
                              state: {
                                project: project,
                                orderID: data.orderID,
                                details: result.details
                              }
                            });
                          }
                        } catch (err: any) {
                          setError(err.message || "Payment capture failed");
                        }
                      }}
                      onError={(err) => {
                        console.error("PayPal Error:", err);
                        setError("Payment failed. Please try again.");
                      }}
                    />
                  </PayPalScriptProvider>
                </div>

                <div className="text-center text-xs text-white/30">
                  By completing your purchase, you agree to our Terms of Service and Refund Policy.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectPurchasePage;
