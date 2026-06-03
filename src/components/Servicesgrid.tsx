import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench, Droplets, Circle, Activity,
  Battery, AlignCenter, Wind, Sparkles,
  ChevronDown,
} from "lucide-react";

import engineImg    from "../assets/images/engine.jpg";
import oilImg       from "../assets/images/oil.jpg";
import brakesImg    from "../assets/images/brakes.jpg";
import diagnosticsImg from "../assets/images/diagnostics.jpg";
import detailingImg from "../assets/images/detailing.jpg";
import workshopImg  from "../assets/images/workshop.jpg";

const services = [
  {
    icon: Wrench,
    title: "Engine Repair",
    short: "Complete engine diagnostics and overhaul by certified technicians.",
    details: [
      "Full engine inspection & compression testing",
      "Timing belt & chain replacement",
      "Head gasket & valve repair",
      "Engine mounts & seal replacement",
      "Complete engine rebuilds",
    ],
    image: engineImg,
    time: "1–3 Days",
    warranty: "12 Months",
  },
  {
    icon: Droplets,
    title: "Oil Change",
    short: "Premium synthetic oil change with full multi-point inspection.",
    details: [
      "Synthetic & semi-synthetic options",
      "Filter replacement",
      "Fluid top-up (coolant, brake, power steering)",
      "Tyre pressure check",
      "30-point vehicle inspection",
    ],
    image: oilImg,
    time: "45 Min",
    warranty: "3 Months",
  },
  {
    icon: Circle,
    title: "Brake Service",
    short: "Full brake system inspection, pad replacement and rotor resurfacing.",
    details: [
      "Brake pad & shoe replacement",
      "Rotor resurfacing or replacement",
      "Brake fluid flush & bleed",
      "Caliper inspection & servicing",
      "ABS system diagnostics",
    ],
    image: brakesImg,
    time: "2–4 Hours",
    warranty: "12 Months",
  },
  {
    icon: Activity,
    title: "Car Diagnostics",
    short: "Advanced OBD-II scanning and full electronic systems check.",
    details: [
      "Full OBD-II fault code scanning",
      "Engine management system check",
      "ABS, airbag & traction control scan",
      "Battery & alternator testing",
      "Sensor calibration & reset",
    ],
    image: diagnosticsImg,
    time: "1–2 Hours",
    warranty: "N/A",
  },
  {
    icon: Battery,
    title: "Battery Replacement",
    short: "Fast battery testing and replacement with top-tier OEM brands.",
    details: [
      "Battery load & health testing",
      "OEM & branded battery supply",
      "Alternator & charging system check",
      "Terminal cleaning & protection",
      "Battery registration (European cars)",
    ],
    image: workshopImg,
    time: "30–60 Min",
    warranty: "12 Months",
  },
  {
    icon: AlignCenter,
    title: "Wheel Alignment",
    short: "Laser-precise 4-wheel alignment for smooth, safe handling.",
    details: [
      "4-wheel computerised alignment",
      "Camber, caster & toe adjustment",
      "Steering wheel centring",
      "Tyre rotation & balancing",
      "Suspension inspection",
    ],
    image: workshopImg,
    time: "1–2 Hours",
    warranty: "6 Months",
  },
  {
    icon: Wind,
    title: "AC Repair",
    short: "Complete A/C system service, recharge and compressor repair.",
    details: [
      "AC gas recharge (R134a / R1234yf)",
      "Compressor repair & replacement",
      "Condenser & evaporator service",
      "Cabin filter replacement",
      "Leak detection & repair",
    ],
    image: diagnosticsImg,
    time: "2–5 Hours",
    warranty: "6 Months",
  },
  {
    icon: Sparkles,
    title: "Car Detailing",
    short: "Interior & exterior detailing that restores your car's showroom finish.",
    details: [
      "Full exterior wash, clay & polish",
      "Paint correction & ceramic coating",
      "Interior deep clean & vacuuming",
      "Leather conditioning",
      "Engine bay cleaning",
    ],
    image: detailingImg,
    time: "4–8 Hours",
    warranty: "N/A",
  },
];

const ServicesGrid = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="py-32 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            All Services
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
            EVERYTHING YOUR <br />
            <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)", color: "transparent" }}>
              CAR NEEDS
            </span>
          </h2>
          <p className="text-white/40 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Click on any service to see full details, estimated time, and warranty information.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isOpen = expanded === i;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`border rounded-sm overflow-hidden transition-colors duration-300 ${
                  isOpen ? "border-[#e8471a]/40 bg-[#0f0f0f]" : "border-white/6 bg-[#0d0d0d] hover:border-white/12"
                }`}
              >
                {/* Header row */}
                <button
                  onClick={() => setExpanded(isOpen ? null : i)}
                  className="w-full flex items-center gap-5 p-6 text-left"
                >
                  {/* Image thumb */}
                  <div className="w-16 h-16 flex-shrink-0 rounded-sm overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Icon + Title */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-sm flex items-center justify-center transition-colors duration-300 flex-shrink-0 ${
                      isOpen ? "bg-[#e8471a]" : "bg-[#e8471a]/10 border border-[#e8471a]/20"
                    }`}>
                      <Icon size={16} className={isOpen ? "text-white" : "text-[#e8471a]"} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-base">{service.title}</h3>
                      <p className="text-white/40 text-xs mt-0.5 leading-relaxed">{service.short}</p>
                    </div>
                  </div>

                  {/* Chevron */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={18} className={isOpen ? "text-[#e8471a]" : "text-white/30"} />
                  </motion.div>
                </button>

                {/* Expanded content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-white/6">
                        <div className="pt-5 grid md:grid-cols-2 gap-6">
                          {/* Details list */}
                          <div>
                            <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-4">
                              What's Included
                            </p>
                            <ul className="space-y-2.5">
                              {service.details.map((d, j) => (
                                <li key={j} className="flex items-center gap-3">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#e8471a] flex-shrink-0" />
                                  <span className="text-white/60 text-sm">{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Meta */}
                          <div className="space-y-4">
                            <div className="bg-[#111] border border-white/6 rounded-sm p-4">
                              <p className="text-white/35 text-xs tracking-[0.15em] uppercase mb-1">Est. Time</p>
                              <p className="text-white font-semibold">{service.time}</p>
                            </div>
                            <div className="bg-[#111] border border-white/6 rounded-sm p-4">
                              <p className="text-white/35 text-xs tracking-[0.15em] uppercase mb-1">Warranty</p>
                              <p className="text-white font-semibold">{service.warranty}</p>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              className="w-full py-3 bg-[#e8471a] text-white text-sm font-semibold tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-colors duration-300"
                            >
                              Book This Service
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;