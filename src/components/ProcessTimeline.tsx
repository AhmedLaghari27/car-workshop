import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Book Appointment", desc: "Schedule your visit online or call us. Pick a time that suits you — no waiting." },
  { num: "02", title: "Full Inspection",  desc: "Our technicians perform a comprehensive multi-point vehicle inspection." },
  { num: "03", title: "Service & Repair", desc: "Approved work begins with genuine parts and precision craftsmanship." },
  { num: "04", title: "Quality Check",    desc: "Rigorous post-service testing ensures everything meets our high standards." },
  { num: "05", title: "Vehicle Delivery", desc: "Your car is detailed, inspected one final time, and returned to you on time." },
];

const ProcessTimeline = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative">
      <div className="max-w-5xl mx-auto px-6">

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
          <h2 className="font-['Bebas_Neue'] text-[clamp(2.8rem,5.5vw,5rem)] tracking-[0.04em] text-white leading-none">
            OUR SERVICE PROCESS
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-[#e8471a]/50 via-[#e8471a]/20 to-transparent" />

          <div className="space-y-12">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start gap-8 pl-16 md:pl-0 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Card */}
                  <div className={`flex-1 ${isEven ? "md:pr-16" : "md:pl-16"}`}>
                    <div className={`${isEven ? "md:ml-auto" : ""} max-w-xs`}>
                      <div className="bg-[#0d0d0d] border border-white/8 hover:border-[#e8471a]/30 transition-colors duration-300 rounded-sm p-6 group">
                        <p className="text-[#e8471a]/50 text-xs font-bold tracking-[0.2em] mb-2">
                          STEP {step.num}
                        </p>
                        <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#e8471a] transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-white/45 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                    <div className="w-4 h-4 rounded-full bg-[#e8471a] border-2 border-[#0a0a0a] relative">
                      <div className="absolute inset-[-4px] rounded-full border border-[#e8471a]/40 animate-ping" />
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;