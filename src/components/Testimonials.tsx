import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Ahmed Raza",
    role: "BMW 5-Series Owner",
    initials: "AR",
    rating: 5,
    text: "AutoForge is the only workshop I trust with my BMW. Their diagnostic precision is unmatched — found an issue three other shops missed. Professional, fast and honest.",
  },
  {
    name: "Sana Malik",
    role: "Toyota Fortuner Owner",
    initials: "SM",
    rating: 5,
    text: "From the moment I walked in, the team was incredibly professional. They explained every step and had my car ready ahead of schedule. Highly recommended.",
  },
  {
    name: "Usman Khan",
    role: "Mercedes C-Class Owner",
    initials: "UK",
    rating: 5,
    text: "Five-star service, every single time. The detailing package they did on my Mercedes was absolutely stunning. It left looking brand new.",
  },
  {
    name: "Farrukh Shaikh",
    role: "Honda Civic Owner",
    initials: "FS",
    rating: 5,
    text: "I've been coming here for 4 years and the quality never drops. Transparent pricing, genuine parts, and a team that genuinely cares. AutoForge is the best.",
  },
  {
    name: "Nadia Hussain",
    role: "Audi A4 Owner",
    initials: "NH",
    rating: 5,
    text: "Finally a workshop where they don't talk down to you. The team explained everything clearly and the results were perfect. My Audi runs better than ever.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-[#0d0d0d] overflow-hidden relative">
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            Client Stories
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(2.8rem,5.5vw,5rem)] tracking-[0.04em] text-white leading-none">
            WHAT OUR CLIENTS SAY
          </h2>
          <p className="text-white/40 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Over 5,000 satisfied customers across Karachi trust AutoForge with their vehicles every year.
          </p>
        </motion.div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640:  { slidesPerView: 1.5 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            className="!pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="bg-[#111111] border border-white/6 hover:border-[#e8471a]/25 transition-all duration-300 rounded-sm p-7 h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={14} className="text-[#e8471a] fill-[#e8471a]" />
                      ))}
                    </div>
                    <div className="text-[#e8471a]/20 font-['Bebas_Neue'] text-6xl leading-none mb-2 select-none">"</div>
                    <p className="text-white/65 text-sm leading-relaxed mb-6">{t.text}</p>
                  </div>

                  <div className="flex items-center gap-4 pt-5 border-t border-white/6">
                    <div className="w-11 h-11 rounded-full bg-[#e8471a]/20 border border-[#e8471a]/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#e8471a] font-bold text-sm">{t.initials}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-white/40 text-xs tracking-wide mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style>{`
        .swiper-pagination-bullet { background: rgba(255,255,255,0.2) !important; opacity: 1 !important; }
        .swiper-pagination-bullet-active { background: #e8471a !important; width: 24px !important; border-radius: 2px !important; }
      `}</style>
    </section>
  );
};

export default Testimonials;