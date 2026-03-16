import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  { value: 40, suffix: "+", label: "Projects" },
  { value: 5, suffix: "+", label: "Years" },
  { value: 15, suffix: "+", label: "Clients" },
  { value: 99, suffix: "%", label: "Uptime" }
];

const Stats = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="stats" className="w-full bg-[#0a0f1e] py-20 relative overflow-hidden">
      {/* Subtle Purple Grid Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(124, 58, 237, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(124, 58, 237, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#7C3AED]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 relative">
          {/* Desktop Dividers */}
          <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-1/4 w-px h-16 bg-white/10" />
          <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-2/4 w-px h-16 bg-white/10" />
          <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-3/4 w-px h-16 bg-white/10" />

          {/* Mobile Dividers */}
          <div className="md:hidden absolute top-0 bottom-0 left-1/2 w-px bg-white/10" />
          <div className="md:hidden absolute top-1/2 left-0 right-0 h-px bg-white/10" />

          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-2 flex items-center">
                {inView ? (
                  <CountUp 
                    end={stat.value} 
                    duration={2.5} 
                    useEasing={true}
                  />
                ) : (
                  "0"
                )}
                <span className="text-[#7C3AED] ml-1">{stat.suffix}</span>
              </div>
              <p className="text-sm md:text-base text-white/60 font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;