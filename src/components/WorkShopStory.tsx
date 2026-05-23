import { motion } from "framer-motion";

const milestones = [
  {
    year: "2010",
    title: "The Beginning",
    desc: "AutoForge opens its doors in PECHS, Karachi with a small team of 4 engineers and a dream to redefine automotive care.",
  },
  {
    year: "2013",
    title: "Expanding Services",
    desc: "We added advanced diagnostics, AC repair, and car detailing — becoming a one-stop solution for all vehicle needs.",
  },
  {
    year: "2016",
    title: "Certified & Recognised",
    desc: "AutoForge receives ASE certification and is recognised as one of Karachi's top-rated workshops with 1,000+ happy clients.",
  },
  {
    year: "2019",
    title: "New Facility",
    desc: "We moved into our modern 8,000 sq ft state-of-the-art facility, equipped with the latest diagnostic and lifting equipment.",
  },
  {
    year: "2022",
    title: "5,000 Clients Milestone",
    desc: "A landmark year — we celebrated our 5,000th satisfied customer and expanded our team to 20 certified professionals.",
  },
  {
    year: "2025",
    title: "Still Going Strong",
    desc: "Today AutoForge continues to set the standard for premium automotive care in Karachi, with plans to expand across Pakistan.",
  },
];

const WorkshopStory = () => {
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

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            Our Journey
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
            THE AUTOFORGE <span className="text-[#e8471a]">STORY</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-[#e8471a]/50 via-[#e8471a]/20 to-transparent hidden md:block" />

          <div className="space-y-10">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center gap-8 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
                >
                  {/* Card */}
                  <div className={`flex-1 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className={`inline-block ${isLeft ? "md:float-right" : ""} bg-[#111] border border-white/6 hover:border-[#e8471a]/30 transition-all duration-300 rounded-sm p-6 max-w-sm w-full group`}>
                      <span className="font-['Bebas_Neue'] text-4xl text-[#e8471a] leading-none block mb-2">
                        {m.year}
                      </span>
                      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#e8471a] transition-colors duration-300">
                        {m.title}
                      </h3>
                      <p className="text-white/45 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>

                  {/* Center dot — desktop */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#e8471a] border-2 border-[#0d0d0d] z-10 items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>

                  {/* Mobile dot */}
                  <div className="md:hidden flex-shrink-0 w-5 h-5 rounded-full bg-[#e8471a] border-2 border-[#0d0d0d] z-10" />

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

export default WorkshopStory;