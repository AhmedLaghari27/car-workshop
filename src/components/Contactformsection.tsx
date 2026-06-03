import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Loader } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const services = [
  "Engine Repair",
  "Oil Change",
  "Brake Service",
  "Car Diagnostics",
  "Battery Replacement",
  "Wheel Alignment",
  "AC Repair",
  "Car Detailing",
  "Other",
];

const ContactFormSection = () => {
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", service: "", message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim())    newErrors.name    = "Name is required";
    if (!form.email.trim())   newErrors.email   = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.phone.trim())   newErrors.phone   = "Phone number is required";
    if (!form.service)        newErrors.service = "Please select a service";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    // Simulate submission
    setTimeout(() => setStatus("success"), 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputClass = (field: keyof FormData) =>
    `w-full bg-[#111] border rounded-sm px-4 py-3.5 text-white text-sm placeholder-white/25 outline-none transition-all duration-300 focus:border-[#e8471a]/60 focus:bg-[#111] ${
      errors[field] ? "border-red-500/60" : "border-white/8 hover:border-white/15"
    }`;

  return (
    <section className="py-32 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#e8471a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-start">

        {/* Left: Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[#e8471a] text-xs tracking-[0.3em] uppercase font-semibold mb-5">
            Book a Service
          </p>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,5vw,5rem)] leading-[0.9] tracking-[0.04em] text-white mb-6">
            SEND US A <br />
            <span className="text-[#e8471a]">MESSAGE</span>
          </h2>
          <p className="text-white/50 leading-relaxed mb-10 max-w-md">
            Fill out the form and one of our service advisors will get back to
            you within 2 hours during working hours.
          </p>

          {/* Promise cards */}
          <div className="space-y-4">
            {[
              { icon: "⚡", title: "Fast Response",    desc: "We reply within 2 hours on working days" },
              { icon: "🔒", title: "No Spam",          desc: "Your information is never shared with anyone" },
              { icon: "✅", title: "Free Consultation", desc: "Get an honest quote with no obligation" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 border border-white/6 bg-[#0d0d0d] rounded-sm"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-white font-semibold text-sm mb-0.5">{item.title}</p>
                  <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bg-[#0d0d0d] border border-white/6 rounded-sm p-8">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  >
                    <CheckCircle size={64} className="text-[#e8471a] mb-6" />
                  </motion.div>
                  <h3 className="font-['Bebas_Neue'] text-3xl text-white tracking-wider mb-3">
                    MESSAGE SENT!
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                    Thank you for reaching out. Our team will contact you within 2 hours.
                  </p>
                  <button
                    onClick={() => { setStatus("idle"); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
                    className="mt-8 px-6 py-2.5 border border-white/15 text-white/60 text-sm hover:border-[#e8471a]/40 hover:text-white transition-all duration-300 rounded-sm"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/50 text-xs tracking-[0.15em] uppercase mb-2 block">
                        Full Name
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Ahmed Raza"
                        className={inputClass("name")}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-white/50 text-xs tracking-[0.15em] uppercase mb-2 block">
                        Phone Number
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+92 300 000 0000"
                        className={inputClass("phone")}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-white/50 text-xs tracking-[0.15em] uppercase mb-2 block">
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="ahmed@example.com"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="text-white/50 text-xs tracking-[0.15em] uppercase mb-2 block">
                      Service Required
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputClass("service")} cursor-pointer`}
                    >
                      <option value="" disabled>Select a service...</option>
                      {services.map((s, i) => (
                        <option key={i} value={s} className="bg-[#111]">{s}</option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-red-400 text-xs mt-1">{errors.service}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-white/50 text-xs tracking-[0.15em] uppercase mb-2 block">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your vehicle and what you need help with..."
                      className={`${inputClass("message")} resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-[#e8471a] text-white font-semibold text-sm tracking-[0.1em] uppercase rounded-sm hover:bg-[#ff5a28] transition-all duration-300 disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>

                  <p className="text-white/25 text-xs text-center">
                    By submitting, you agree to be contacted by our team regarding your enquiry.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactFormSection;