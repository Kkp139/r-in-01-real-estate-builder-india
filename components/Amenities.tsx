"use client";

import { motion } from "framer-motion";

const amenities = [
  { icon: "🏊", label: "Swimming Pool" },
  { icon: "💪", label: "Gymnasium" },
  { icon: "🏛️", label: "Clubhouse" },
  { icon: "🎠", label: "Children's Play Area" },
  { icon: "🌿", label: "Landscaped Gardens" },
  { icon: "🔒", label: "24/7 Security" },
  { icon: "⚡", label: "Power Backup" },
  { icon: "🚗", label: "Car Parking" },
  { icon: "🏃", label: "Jogging Track" },
  { icon: "🎭", label: "Multipurpose Hall" },
  { icon: "🎮", label: "Indoor Games" },
  { icon: "☀️", label: "Solar Panels" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
} as const;

export default function Amenities() {
  return (
    <section id="amenities" className="py-20 bg-[#fafaf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#d4a017] font-bold uppercase tracking-widest text-sm">
            Lifestyle Amenities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            World-Class Amenities
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Over 20,000 sqft of amenity space designed to enrich your everyday
            lifestyle at Skyline Heights.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {amenities.map((amenity) => (
            <motion.div
              key={amenity.label}
              variants={itemVariants}
              whileHover={{ scale: 1.08, y: -4 }}
              className="flex flex-col items-center gap-3 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-[#d4a017]/40 hover:shadow-lg cursor-default transition-shadow duration-300"
            >
              <span className="text-4xl">{amenity.icon}</span>
              <span className="text-[#1e3a5f] font-semibold text-xs text-center leading-tight">
                {amenity.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-[#1e3a5f] text-white px-6 py-3 rounded-full text-sm">
            <span>🏆</span>
            <span>
              IGBC Green Certified Building · Low Maintenance Costs Guaranteed
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
