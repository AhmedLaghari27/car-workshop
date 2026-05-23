import { motion } from "framer-motion";
import { Wrench, Activity, Sparkles, AlignCenter } from "lucide-react";

const team = [
  {
    name: "Tariq Mehmood",
    role: "Lead Engine Specialist",
    exp: "18 Years",
    icon: Wrench,
    initials: "TM",
    bio: "Master technician specialising in engine overhauls for European and Japanese vehicles.",
  },
  {
    name: "Bilal Aslam",
    role: "Diagnostic Engineer",
    exp: "12 Years",
    icon: Activity,
    initials: "BA",
    bio: "Expert in advanced OBD-II diagnostics and electronic systems across all vehicle classes.",
  },
  {
    name: "Kamran Ali",
    role: "Wheel & Suspension Expert",
    exp: "10 Years",
    icon: AlignCenter,
    initials: "KA",
    bio: "Precision alignment and suspension specialist with a passion for ride quality and safety.",
  },
  {
    name: "Zain ul Abideen",
    role: "Detailing & Finishing",
    exp: "8 Years",
    icon: Sparkles,
    initials: "ZA",
    bio: "Master detailer who brings showroom quality finish to every vehicle that passes through.",
  },
];

const TeamSection = () => {
  return (
    <section className="py-32 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div>
            <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              The People
            </p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
              MEET OUR <br />
              <span className="text-[#e8471a]">EXPERT TEAM</span>
            </h2>
          </div>
          <p className="text-white/45 max-w-sm text-sm leading-relaxed md:text-right">
            Each member of our team is hand-picked for their expertise,
            passion, and commitment to excellence.
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => {
            const Icon = member.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group bg-[#111] border border-white/6 hover:border-[#e8471a]/30 rounded-sm p-7 transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#e8471a]/0 to-[#e8471a]/0 group-hover:from-[#e8471a]/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />

                {/* Avatar */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-sm bg-gradient-to-br from-[#e8471a]/20 to-[#e8471a]/5 border border-[#e8471a]/25 flex items-center justify-center mx-auto group-hover:border-[#e8471a]/50 transition-colors duration-300">
                    <span className="font-['Bebas_Neue'] text-3xl text-[#e8471a] tracking-wider">
                      {member.initials}
                    </span>
                  </div>
                  {/* Icon badge */}
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#e8471a] rounded-sm flex items-center justify-center mx-auto left-1/2 translate-x-4">
                    <Icon size={14} className="text-white" />
                  </div>
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="text-white font-semibold text-base mb-1 group-hover:text-[#e8471a] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[#e8471a] text-xs tracking-[0.15em] uppercase mb-3">
                    {member.role}
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-4">{member.bio}</p>

                  {/* Experience badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/8 bg-white/3 rounded-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#e8471a]" />
                    <span className="text-white/50 text-xs tracking-wide">{member.exp} Experience</span>
                  </div>
                </div>

                {/* Bottom line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#e8471a]/0 to-transparent group-hover:via-[#e8471a]/50 transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;