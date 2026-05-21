import { motion } from "framer-motion";
import { PhoneCall, ArrowRight } from "lucide-react";
import heroBg from "../assets/images/hero-bg.jpg";

const CTABanner = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0a0a0a]/80" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent z-10" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5">
          Ready to Get Started?
        </p>
        <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[0.04em] text-white mb-6">
          YOUR CAR DESERVES <br />
          <span className="text-[#e8471a]">THE BEST CARE</span>
        </h2>
        <p className="text-white/55 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Book your service appointment today and experience the AutoForge
          difference. Premium care, guaranteed results.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-3 px-9 py-4 bg-[#e8471a] text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-all duration-300"
          >
            Book a Service
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.a
            href="tel:+92300000000"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-3 px-9 py-4 border border-white/20 text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:border-white/50 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
          >
            <PhoneCall size={16} />
            Call Us Now
          </motion.a>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {["✓ 12-Month Warranty", "✓ Genuine Parts", "✓ Certified Technicians", "✓ Free Inspection"].map((badge, i) => (
            <span key={i} className="text-white/40 text-sm tracking-wide">{badge}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CTABanner;