import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const hours = [
  { day: "Monday",    time: "8:00 AM – 8:00 PM",  open: true },
  { day: "Tuesday",   time: "8:00 AM – 8:00 PM",  open: true },
  { day: "Wednesday", time: "8:00 AM – 8:00 PM",  open: true },
  { day: "Thursday",  time: "8:00 AM – 8:00 PM",  open: true },
  { day: "Friday",    time: "8:00 AM – 6:00 PM",  open: true },
  { day: "Saturday",  time: "9:00 AM – 6:00 PM",  open: true },
  { day: "Sunday",    time: "10:00 AM – 4:00 PM", open: true },
];

const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

const WorkingHours = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left: Heading */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5">
            Opening Times
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,5vw,5rem)] leading-[0.9] tracking-[0.04em] text-white mb-6">
            WORKING <br />
            <span className="text-[#e8471a]">HOURS</span>
          </h2>
          <p className="text-white/45 leading-relaxed max-w-sm mb-8">
            We're open 7 days a week to keep your vehicle running at its best.
            Walk-ins are welcome, but appointments are recommended.
          </p>

          {/* Live indicator */}
          <div className="inline-flex items-center gap-3 px-5 py-3 border border-[#e8471a]/30 bg-[#e8471a]/5 rounded-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e8471a] animate-pulse" />
            <span className="text-[#e8471a] text-sm font-semibold tracking-wide">
              We're Open Today
            </span>
          </div>

          {/* Decorative big clock text */}
          <p
            className="font-['Bebas_Neue'] text-[8rem] leading-none mt-6 select-none pointer-events-none"
            style={{ WebkitTextStroke: "1px rgba(232,71,26,0.08)", color: "transparent" }}
          >
            24/7
          </p>
        </motion.div>

        {/* Right: Hours table */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#0d0d0d] border border-white/6 rounded-sm overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/6 bg-[#111]">
            <Clock size={16} className="text-[#e8471a]" />
            <span className="text-white/60 text-sm tracking-[0.1em] uppercase font-medium">
              Weekly Schedule
            </span>
          </div>

          {/* Rows */}
          <div>
            {hours.map((h, i) => {
              const isToday = h.day === today;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className={`flex items-center justify-between px-6 py-4 border-b border-white/4 last:border-0 transition-colors duration-200 ${
                    isToday ? "bg-[#e8471a]/8" : "hover:bg-white/2"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isToday && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e8471a] animate-pulse flex-shrink-0" />
                    )}
                    <span className={`text-sm font-medium ${isToday ? "text-[#e8471a]" : "text-white/60"}`}>
                      {h.day}
                      {isToday && (
                        <span className="ml-2 text-[10px] tracking-[0.15em] uppercase bg-[#e8471a]/20 text-[#e8471a] px-2 py-0.5 rounded-full">
                          Today
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm ${isToday ? "text-white font-semibold" : "text-white/45"}`}>
                      {h.time}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${h.open ? "bg-green-500" : "bg-red-500"}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Footer note */}
          <div className="px-6 py-4 bg-[#111] border-t border-white/6">
            <p className="text-white/30 text-xs leading-relaxed">
              * Emergency services available 24/7. Call us anytime for urgent repairs.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkingHours;