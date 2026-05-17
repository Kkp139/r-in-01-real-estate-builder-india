"use client";

import { motion } from "framer-motion";

const highlights = [
  {
    icon: "📍",
    title: "Prime Location",
    desc: "Strategically located in Ahmedabad with easy access to schools, hospitals, IT parks, and major highways.",
  },
  {
    icon: "🏠",
    title: "Unit Types",
    desc: "Spacious 2BHK (950 sqft) and 3BHK (1250–1450 sqft) apartments designed for modern living.",
  },
  {
    icon: "📅",
    title: "Possession Date",
    desc: "December 2025 possession as per RERA commitment. Zero delays guaranteed by builder's track record.",
  },
  {
    icon: "💰",
    title: "Price Per Sqft",
    desc: "Competitive pricing at ₹4,500–₹5,200/sqft with flexible payment plans including CLP options.",
  },
  {
    icon: "✅",
    title: "RERA Registered",
    desc: "RERA No: GJ/CMP/XXXXX/2024. Full compliance ensures your investment is legally protected.",
  },
  {
    icon: "🏦",
    title: "Home Loan Partners",
    desc: "Pre-approved home loans from SBI, HDFC, ICICI, Axis Bank. Dedicated loan assistance desk on-site.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
} as const;

export default function ProjectHighlights() {
  return (
    <section className="py-20 bg-[#fafaf8]" id="highlights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#d4a017] font-bold uppercase tracking-widest text-sm">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            Project Highlights
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Skyline Heights is built on Aarav Realty's 15+ years of excellence,
            delivering homes that go beyond expectations.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {highlights.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-[#d4a017]/30 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-[#1e3a5f] font-bold text-lg mb-2 group-hover:text-[#d4a017] transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
