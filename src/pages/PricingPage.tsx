import { motion } from "framer-motion";
import { Check, Zap, Shield, Crown } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Perfect for exploring and learning.",
    features: [
      "View all project details",
      "Access to free tools",
      "Basic blog access",
      "Community support"
    ],
    color: "from-blue-500/20 to-blue-600/5",
    buttonText: "Get Started",
    popular: false
  },
  {
    name: "Pro",
    price: "19",
    description: "For serious developers building real apps.",
    features: [
      "Everything in Free",
      "Download source code",
      "Priority support",
      "All security tools",
      "Commercial license"
    ],
    color: "from-purple-500/20 to-purple-600/5",
    buttonText: "Subscribe Now",
    popular: true
  },
  {
    name: "Enterprise",
    price: "49",
    description: "Full access + custom development support.",
    features: [
      "Everything in Pro",
      "Custom development",
      "1-on-1 consultation",
      "White-label options",
      "24/7 Dedicated support"
    ],
    color: "from-emerald-500/20 to-emerald-600/5",
    buttonText: "Contact Sales",
    popular: false
  }
];

const PricingPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white selection:bg-[#7C3AED]/30 selection:text-[#A78BFA]">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Crown size={14} />
            Pricing Plans
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Invest in your <span className="text-primary text-glow">Growth</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Choose the plan that fits your needs. Upgrade your development journey with premium resources and support.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className={`relative p-8 rounded-3xl border backdrop-blur-sm flex flex-col ${
                plan.popular 
                  ? "bg-white/5 border-primary/50 shadow-[0_0_30px_rgba(124,58,237,0.15)]" 
                  : "bg-white/[0.02] border-white/10"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-black text-xs font-bold uppercase tracking-widest rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10`} />

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-white/40 mb-1">/mo</span>
                </div>
                <p className="text-white/60 text-sm">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm text-white/80">
                    <div className={`mt-0.5 p-0.5 rounded-full ${plan.popular ? "bg-primary/20 text-primary" : "bg-white/10 text-white/60"}`}>
                      <Check size={10} strokeWidth={3} />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                plan.popular 
                  ? "bg-primary text-black hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]" 
                  : "bg-white/5 border border-white/10 hover:bg-white/10"
              }`}>
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PricingPage;