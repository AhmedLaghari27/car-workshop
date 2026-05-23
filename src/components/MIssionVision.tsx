import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

const cards = [
  {
    icon: Target,
    label: "Our Mission",
    title: "Precision in Every Service",
    desc: "To deliver world-class automotive care through certified expertise, genuine parts, and a relentless commitment to quality — making every vehicle perform at its absolute best.",
    color: "#e8471a",
  },
  {
    icon: Eye,
    label: "Our Vision",
    title: "Pakistan's Most Trusted Workshop",
    desc: "To become the most trusted and recognised premium automotive workshop across Pakistan, setting new standards for service excellence, transparency, and customer satisfaction.",
    color: "#f59e0b",
  },
  {
    icon: Heart,
    label: "Our Values",
    title: "Integrity Above All",
    desc: "Honest diagnostics, fair pricing, genuine parts, and zero shortcuts. We treat every vehicle as if it were our own — with care, respect, and uncompromising dedication.",
    color: "#e8471a",
  },
];

const MissionVision = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#e8471a]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            What Drives Us
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
            MISSION, VISION <br />
            <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)", color: "transparent" }}>
              & VALUES
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative bg-[#0d0d0d] border border-white/6 hover:border-[#e8471a]/30 rounded-sm p-8 transition-all duration-300 overflow-hidden"
              >
                {/* BG glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#e8471a]/0 to-[#e8471a]/0 group-hover:from-[#e8471a]/5 group-hover:to-transparent transition-all duration-500" />

                {/* Icon */}
                <div className="w-14 h-14 rounded-sm bg-[#e8471a]/10 border border-[#e8471a]/20 flex items-center justify-center mb-6 group-hover:bg-[#e8471a] transition-colors duration-300">
                  <Icon size={22} className="text-[#e8471a] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Label */}
                <p className="text-[#e8471a] text-xs tracking-[0.25em] uppercase font-semibold mb-3">
                  {card.label}
                </p>

                {/* Title */}
                <h3 className="text-white font-['Bebas_Neue'] text-2xl tracking-[0.05em] mb-4 leading-tight">
                  {card.title}
                </h3>

                {/* Desc */}
                <p className="text-white/45 text-sm leading-relaxed">{card.desc}</p>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#e8471a]/0 via-[#e8471a]/40 to-[#e8471a]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;