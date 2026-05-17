"use client";

import { motion } from "framer-motion";

const reraPoints = [
  {
    icon: "⏰",
    title: "On-Time Delivery Guarantee",
    desc: "RERA mandates builders to complete projects by the promised date or face financial penalties.",
  },
  {
    icon: "🛡️",
    title: "Builder Accountability",
    desc: "All project details — layout, specifications, timelines — are publicly registered and legally binding.",
  },
  {
    icon: "💰",
    title: "Your Money is Safe",
    desc: "70% of your payments are held in an escrow account and can only be used for this project's construction.",
  },
  {
    icon: "📋",
    title: "Transparent Transactions",
    desc: "No hidden charges. All terms, pricing, and carpet area calculations are RERA-compliant and disclosed upfront.",
  },
];

export default function RERASection() {
  return (
    <section className="py-20 bg-[#1e3a5f]" id="rera">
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
            Legal Compliance &amp; Buyer Protection
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            RERA Registered Project
          </h2>
          {/* RERA number badge */}
          <div className="inline-flex items-center gap-3 bg-[#d4a017] text-[#1e3a5f] font-bold text-sm sm:text-base px-6 py-3 rounded-full mt-2">
            <span>✅</span>
            <span>RERA No: GJ/CMP/XXXXX/2024</span>
          </div>
          <p className="text-white/70 max-w-2xl mx-auto mt-6">
            Skyline Heights is fully registered under the Real Estate
            (Regulation and Development) Act, 2016 with Gujarat RERA. Your
            investment is 100% protected.
          </p>
        </motion.div>

        {/* Points grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {reraPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
            >
              <div className="text-3xl mb-4">{point.icon}</div>
              <h3 className="text-[#d4a017] font-bold text-base mb-2">
                {point.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* RERA helpline */}
          <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-center">
            <div className="text-white/60 text-xs uppercase tracking-widest mb-1">
              Gujarat RERA Helpline
            </div>
            <div className="text-[#d4a017] font-bold text-xl">1800-233-1050</div>
            <div className="text-white/50 text-xs mt-1">Toll-Free · 9AM–6PM</div>
          </div>

          {/* RERA portal */}
          <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-center">
            <div className="text-white/60 text-xs uppercase tracking-widest mb-1">
              Verify on Gujarat RERA Portal
            </div>
            <div className="text-[#d4a017] font-bold text-base">
              gujrera.gujarat.gov.in
            </div>
            <div className="text-white/50 text-xs mt-1">
              Check project status anytime
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "🏆 15+ Years Track Record",
              "🏗️ 50+ Projects Delivered",
              "😊 5000+ Happy Families",
            ].map((badge) => (
              <span
                key={badge}
                className="bg-white/10 border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
