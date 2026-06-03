import { motion } from "framer-motion";
import workshopImg from "../assets/images/workshop.jpg";

const ServicesHero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0">
        <img src={workshopImg} alt="" className="w-full h-full object-cover" />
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
          <span className="text-[#e8471a] text-xs tracking-[0.2em] uppercase">Services</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-['Bebas_Neue'] text-[clamp(4rem,10vw,8rem)] leading-[0.9] tracking-[0.05em] text-white mb-6"
        >
          WHAT WE <span className="text-[#e8471a]">OFFER</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed"
        >
          From quick oil changes to complete engine overhauls — every service
          delivered with precision, speed, and a quality guarantee.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-8 w-24 h-[2px] bg-[#e8471a] mx-auto origin-left"
        />

        {/* Quick stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap justify-center gap-8"
        >
          {[
            { val: "8+", label: "Services" },
            { val: "15+", label: "Years Exp." },
            { val: "24/7", label: "Support" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-['Bebas_Neue'] text-3xl text-[#e8471a] leading-none">{s.val}</p>
              <p className="text-white/40 text-xs tracking-[0.2em] uppercase mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
    </section>
  );
};

export default ServicesHero;