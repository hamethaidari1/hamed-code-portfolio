import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useInView } from "react-intersection-observer";

const testimonials = [
  {
    name: "Sarah K.",
    role: "CTO @ TechCorp",
    content: "Hamed built our security audit tool in 3 weeks. Exceptional attention to detail.",
    rating: 5,
    initials: "SK",
    color: "bg-blue-500",
  },
  {
    name: "Mike R.",
    role: "Startup Founder",
    content: "Best iOS developer I've worked with. Clean code and great communication.",
    rating: 5,
    initials: "MR",
    color: "bg-emerald-500",
  },
  {
    name: "Ahmad L.",
    role: "Product Manager",
    content: "Identified critical vulnerabilities in our app. Highly recommend for security work.",
    rating: 5,
    initials: "AL",
    color: "bg-orange-500",
  },
];

const Testimonials = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="testimonials" className="relative bg-[#0a0f1e] overflow-hidden py-32" ref={ref}>
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#4F46E5]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            What Clients Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] mx-auto rounded-full" />
        </motion.div>

        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 snap-x snap-mandatory hide-scrollbar">
          {testimonials.map((testi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="min-w-[300px] sm:min-w-0 snap-center relative p-[28px] rounded-[16px] backdrop-blur-[10px] transition-all duration-300 hover:-translate-y-1 group"
              style={{
                background: 'rgba(124,58,237,0.08)',
                border: '1px solid rgba(124,58,237,0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(124,58,237,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(124,58,237,0.2)';
              }}
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#7C3AED]/20 group-hover:text-[#7C3AED]/40 transition-colors" />
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              
              <p className="text-white/80 text-lg leading-relaxed mb-8 relative z-10 min-h-[80px]">
                "{testi.content}"
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-white/10 relative z-10">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${testi.color}`}>
                  {testi.initials}
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">{testi.name}</h4>
                  <p className="text-white/50 text-sm">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
