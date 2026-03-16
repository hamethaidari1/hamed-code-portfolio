import { motion } from "framer-motion";
import { Globe, Cpu, ShieldAlert, Smartphone, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Globe,
      title: t("services.web.title"),
      description: t("services.web.description"),
      price: "$1,500",
      color: "from-blue-500/20 to-blue-600/5",
    },
    {
      icon: Cpu,
      title: t("services.api.title"),
      description: t("services.api.description"),
      price: "$800",
      color: "from-purple-500/20 to-purple-600/5",
    },
    {
      icon: ShieldAlert,
      title: t("services.security.title"),
      description: t("services.security.description"),
      price: "$2,000",
      color: "from-primary/20 to-primary/5",
    },
    {
      icon: Smartphone,
      title: t("services.mobile.title"),
      description: t("services.mobile.description"),
      price: "$2,500",
      color: "from-emerald-500/20 to-emerald-600/5",
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-[#0a0f1e]">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("services.title").split(" ")[0]} <span className="text-primary text-glow">{t("services.title").split(" ")[1]}</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 glass-card border border-white/5 hover:border-primary/30 transition-all duration-500"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-white/50 text-sm leading-relaxed mb-8 h-20">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div>
                    <span className="text-xs text-white/40 block mb-1 uppercase tracking-tighter">{t("services.startingFrom")}</span>
                    <span className="text-xl font-bold text-white">{service.price}</span>
                  </div>
                  
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
};

export default Services;
