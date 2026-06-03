import { motion } from "framer-motion";
import { CalendarCheck, SearchCheck, Wrench, ShieldCheck, Car } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    num: "01",
    title: "Book Appointment",
    desc: "Schedule online or call us. Choose your preferred date and time — we'll confirm within minutes.",
  },
  {
    icon: SearchCheck,
    num: "02",
    title: "Vehicle Inspection",
    desc: "Our certified technicians perform a thorough multi-point inspection and share a full report.",
  },
  {
    icon: Wrench,
    num: "03",
    title: "Precision Repair",
    desc: "Work begins only after your approval. We use genuine OEM parts and proven techniques.",
  },
  {
    icon: ShieldCheck,
    num: "04",
    title: "Quality Check",
    desc: "Every job goes through a rigorous quality assurance process before we consider it complete.",
  },
  {
    icon: Car,
    num: "05",
    title: "Vehicle Handover",
    desc: "Your car is cleaned, inspected one final time, and returned to you on schedule — guaranteed.",
  },
];

const ServiceProcess = () => {
  return (
    <section className="py-32 bg-[#0d0d0d] relative overflow-hidden">
      {/* BG pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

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
            How It Works
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
            OUR SERVICE <span className="text-[#e8471a]">PROCESS</span>
          </h2>
        </motion.div>

        {/* Steps — horizontal on desktop */}
        <div className="relative">
          {/* Connecting line desktop */}
          <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon circle */}
                  <div className="relative mb-6 z-10">
                    <div className="w-[104px] h-[104px] rounded-full bg-[#0a0a0a] border-2 border-[#e8471a]/20 group-hover:border-[#e8471a] transition-colors duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[#e8471a]/10 group-hover:bg-[#e8471a] transition-colors duration-300 flex items-center justify-center">
                        <Icon size={24} className="text-[#e8471a] group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#e8471a] flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">{step.num}</span>
                    </div>
                  </div>

                  <h3 className="text-white font-semibold text-base mb-3 group-hover:text-[#e8471a] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceProcess;