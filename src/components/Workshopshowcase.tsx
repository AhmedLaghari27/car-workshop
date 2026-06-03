import { motion } from "framer-motion";
import workshopImg  from "../assets/images/workshop.jpg";
import engineImg    from "../assets/images/engine.jpg";
import detailingImg from "../assets/images/detailing.jpg";
import diagnosticsImg from "../assets/images/diagnostics.jpg";

const photos = [
  { src: workshopImg,    label: "Main Workshop Bay",    span: "lg:col-span-2 lg:row-span-2" },
  { src: engineImg,      label: "Engine Department",    span: "" },
  { src: detailingImg,   label: "Detailing Studio",     span: "" },
  { src: diagnosticsImg, label: "Diagnostics Centre",   span: "" },
];

const WorkshopShowcase = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              Our Facility
            </p>
            <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[0.04em] text-white">
              INSIDE THE <br />
              <span className="text-[#e8471a]">AUTOFORGE</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm text-sm leading-relaxed md:text-right">
            8,000 sq ft of state-of-the-art workshop space equipped with the
            latest tools and technology.
          </p>
        </motion.div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 h-auto lg:h-[560px]">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-sm group ${photo.span} h-56 lg:h-auto`}
            >
              <img
                src={photo.src}
                alt={photo.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent" />

              {/* Label */}
              <div className="absolute bottom-4 left-4">
                <span className="text-white/70 text-xs tracking-[0.15em] uppercase font-medium">
                  {photo.label}
                </span>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-[#e8471a]/30 transition-colors duration-300 rounded-sm pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Bottom feature row */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { val: "8,000", unit: "sq ft", label: "Workshop Space" },
            { val: "10+",   unit: "",       label: "Hydraulic Lifts" },
            { val: "OEM",   unit: "",       label: "Parts Only" },
            { val: "CCTV",  unit: "",       label: "24/7 Security" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border border-white/6 bg-[#0d0d0d] rounded-sm px-5 py-4 text-center"
            >
              <p className="font-['Bebas_Neue'] text-2xl text-[#e8471a] leading-none">
                {f.val}<span className="text-base ml-0.5">{f.unit}</span>
              </p>
              <p className="text-white/40 text-xs tracking-[0.15em] uppercase mt-1">{f.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopShowcase;