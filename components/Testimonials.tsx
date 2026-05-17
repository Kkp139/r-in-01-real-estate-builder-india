"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rajesh Patel",
    city: "Ahmedabad",
    flat: "3BHK, Tower A",
    rating: 5,
    quote:
      "Aarav Realty delivered on every promise. The construction quality is outstanding and the amenities are exactly as shown in the brochure. I've referred 3 of my friends already!",
  },
  {
    name: "Priya Mehta",
    city: "Surat",
    flat: "2BHK, Tower B",
    rating: 5,
    quote:
      "Being an NRI investor, I was worried about transparency. But Aarav Realty's RERA compliance and regular project updates gave me complete confidence. The HDFC home loan tie-up made the process seamless.",
  },
  {
    name: "Vikram Shah",
    city: "Gandhinagar",
    flat: "3BHK Premium, Tower C",
    rating: 5,
    quote:
      "The location is perfect — 5 minutes from my office at Infosys and the kids love the swimming pool. The possession was on time as promised. Very professional team.",
  },
  {
    name: "Anita Desai",
    city: "Ahmedabad",
    flat: "2BHK, Tower A",
    rating: 5,
    quote:
      "As a first-time homebuyer, the sales team guided us through every step. The RERA registration gave us peace of mind. Skyline Heights truly feels like home.",
  },
  {
    name: "Suresh & Kalpana Joshi",
    city: "Vadodara",
    flat: "3BHK, Tower B",
    rating: 5,
    quote:
      "We've lived in multiple apartments but Skyline Heights stands out for its quality finishes, power backup, and the responsive maintenance team. Worth every rupee.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="text-[#d4a017] font-bold uppercase tracking-widest text-sm">
            Resident Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            What Our Residents Say
          </h2>
        </motion.div>

        {/* Overall rating banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 bg-[#1e3a5f] rounded-2xl px-8 py-6 mb-12"
        >
          <div className="text-center">
            <div className="text-5xl font-bold text-[#d4a017]">4.9</div>
            <div className="flex justify-center gap-0.5 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-[#d4a017] text-xl">★</span>
              ))}
            </div>
            <div className="text-white/60 text-xs mt-1">Overall Rating</div>
          </div>
          <div className="w-px h-16 bg-white/20 hidden sm:block" />
          <div className="text-center">
            <div className="text-5xl font-bold text-[#d4a017]">200+</div>
            <div className="text-white font-semibold">Happy Families</div>
            <div className="text-white/60 text-xs mt-1">Across 3 projects</div>
          </div>
          <div className="w-px h-16 bg-white/20 hidden sm:block" />
          <div className="text-center">
            <div className="text-5xl font-bold text-[#d4a017]">15+</div>
            <div className="text-white font-semibold">Years of Trust</div>
            <div className="text-white/60 text-xs mt-1">Since 2009</div>
          </div>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#fafaf8] rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-[#d4a017]">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[#1e3a5f] font-bold text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">
                    {t.flat} · {t.city}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
