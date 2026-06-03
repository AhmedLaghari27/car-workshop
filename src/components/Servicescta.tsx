import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "../assets/images/hero-bg.jpg";

const ServicesCTA = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0a0a0a]/82" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/50 to-transparent z-10" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5">
          Ready To Book?
        </p>
        <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[0.04em] text-white mb-6">
          LET'S GET YOUR <br />
          <span className="text-[#e8471a]">CAR SORTED</span>
        </h2>
        <p className="text-white/50 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Book a service online, give us a call, or drop by our workshop in PECHS,
          Karachi. We're ready when you are.
        </p>

        {/* 3 CTAs */}
        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-3 px-8 py-4 bg-[#e8471a] text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-all duration-300"
          >
            Book Online
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.a
            href="tel:+92300000000"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:border-white/40 hover:bg-white/5 transition-all duration-300"
          >
            <PhoneCall size={16} />
            Call Now
          </motion.a>

          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:border-white/40 hover:bg-white/5 transition-all duration-300"
            >
              <MessageSquare size={16} />
              Contact Us
            </motion.button>
          </Link>
        </div>

        {/* Trust row */}
        <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {["✓ Free Inspection", "✓ Same-Day Service", "✓ 12-Month Warranty", "✓ Genuine Parts"].map((b, i) => (
            <span key={i} className="text-white/35 text-sm tracking-wide">{b}</span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ServicesCTA;