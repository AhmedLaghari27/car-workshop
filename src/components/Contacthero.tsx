import { motion } from "framer-motion";
import heroBg from "../assets/images/hero-bg.jpg";

const ContactHero = () => {
  return (
    <section className="relative h-[65vh] min-h-[480px] flex items-center justify-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/75 via-[#0a0a0a]/60 to-[#0a0a0a]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Home</span>
          <span className="w-8 h-[1px] bg-[#e8471a]/50" />
          <span className="text-[#e8471a] text-xs tracking-[0.2em] uppercase">Contact Us</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-['Bebas_Neue'] text-[clamp(4rem,10vw,8rem)] leading-[0.9] tracking-[0.05em] text-white mb-6"
        >
          GET IN <span className="text-[#e8471a]">TOUCH</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed"
        >
          Have a question, need a quote, or want to book a service?
          We're here and ready to help — reach out anytime.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-8 w-24 h-[2px] bg-[#e8471a] mx-auto origin-left"
        />

        {/* Quick contact pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="tel:+92300000000"
            className="flex items-center gap-2 px-5 py-2.5 border border-white/15 bg-white/5 backdrop-blur-sm rounded-full text-white/70 text-sm hover:border-[#e8471a]/50 hover:text-white transition-all duration-300"
          >
            📞 +92 300 000 0000
          </a>
          <a
            href="mailto:info@autoforge.pk"
            className="flex items-center gap-2 px-5 py-2.5 border border-white/15 bg-white/5 backdrop-blur-sm rounded-full text-white/70 text-sm hover:border-[#e8471a]/50 hover:text-white transition-all duration-300"
          >
            ✉️ info@autoforge.pk
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
    </section>
  );
};

export default ContactHero;