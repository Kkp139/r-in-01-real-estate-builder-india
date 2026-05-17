"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
} as const;

const stats = [
  { value: "200", label: "Total Units" },
  { value: "12", label: "Storeys" },
  { value: "3", label: "Towers" },
  { value: "RERA", label: "Registered" },
];

export default function Hero() {
  return (
    <section
      id="overview"
      className="relative min-h-screen flex items-center bg-[#1e3a5f] overflow-hidden pt-28"
    >
      {/* Gold radial glow */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,160,23,0.15) 0%, rgba(212,160,23,0.05) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-white"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-red-600 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full animate-pulse">
                🔥 Only 45 Units Left!
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-6"
            >
              Skyline Heights —{" "}
              <span className="text-[#d4a017]">Where Modern</span>
              <br />
              Meets Comfort
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-white/75 text-base sm:text-lg md:text-xl mb-8 leading-relaxed"
            >
              Premium 2BHK &amp; 3BHK Apartments | Ahmedabad, Gujarat
              <br />
              <span className="text-[#d4a017] font-semibold">
                Starting ₹45 Lakhs onwards
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <a
                href="#register"
                className="inline-block bg-[#d4a017] hover:bg-[#b8880f] text-[#1e3a5f] font-bold text-base px-8 py-4 rounded-full text-center transition-all duration-300 shadow-lg hover:shadow-[#d4a017]/30 hover:scale-105"
              >
                Register Your Interest
              </a>
              <a
                href="#"
                className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#1e3a5f] font-bold text-base px-8 py-4 rounded-full text-center transition-all duration-300"
              >
                Download Brochure
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 text-sm text-white/60"
            >
              <span className="flex items-center gap-1">✅ RERA Registered</span>
              <span className="flex items-center gap-1">🏦 Home Loans Available</span>
              <span className="flex items-center gap-1">🔑 Ready Possession</span>
            </motion.div>
          </motion.div>

          {/* Right: Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" as const }}
            className="flex flex-col gap-6"
          >
            {/* Floating stats card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-[#d4a017] font-bold text-lg mb-4 text-center">
                Project at a Glance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 rounded-xl p-4 text-center"
                  >
                    <div className="text-3xl font-bold text-[#d4a017]">
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-sm mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project image placeholder */}
            <div className="bg-white/5 border border-white/20 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-3">🏙️</div>
              <div className="text-white font-semibold text-lg">
                Skyline Heights
              </div>
              <div className="text-white/50 text-sm mt-1">
                Artist Impression — Ahmedabad
              </div>
              <div className="mt-4 inline-block bg-[#d4a017]/20 border border-[#d4a017] text-[#d4a017] text-xs font-bold px-3 py-1.5 rounded-full">
                GJ/CMP/XXXXX/2024
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L48 69.3C96 58.7 192 37.3 288 32C384 26.7 480 37.3 576 48C672 58.7 768 69.3 864 64C960 58.7 1056 37.3 1152 32C1248 26.7 1344 37.3 1392 42.7L1440 48V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0Z"
            fill="#fafaf8"
          />
        </svg>
      </div>
    </section>
  );
}
