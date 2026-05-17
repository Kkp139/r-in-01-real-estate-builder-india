"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const plans = [
  {
    id: "2bhk",
    label: "2BHK",
    area: "950 sqft",
    price: "₹45 Lakhs",
    pricePerSqft: "₹4,736/sqft",
    available: 28,
    rooms: 2,
    bathrooms: 2,
    balconies: 1,
    features: [
      "Master Bedroom with attached bath",
      "Living + Dining area",
      "Modular kitchen",
      "1 Balcony",
      "2 covered car parks",
    ],
    layout: "🛏️🛁🪴",
    color: "#d4a017",
  },
  {
    id: "3bhk",
    label: "3BHK",
    area: "1250 sqft",
    price: "₹62 Lakhs",
    pricePerSqft: "₹4,960/sqft",
    available: 12,
    rooms: 3,
    bathrooms: 2,
    balconies: 2,
    features: [
      "Master Bedroom with attached bath",
      "2 additional bedrooms",
      "Large Living + Dining area",
      "Modular kitchen with utility",
      "2 Balconies",
    ],
    layout: "🛏️🛏️🛁🛁🪴🪴",
    color: "#1e3a5f",
  },
  {
    id: "3bhk-premium",
    label: "3BHK Premium",
    area: "1450 sqft",
    price: "₹74 Lakhs",
    pricePerSqft: "₹5,103/sqft",
    available: 5,
    rooms: 3,
    bathrooms: 3,
    balconies: 2,
    features: [
      "Master suite with walk-in wardrobe",
      "2 premium bedrooms with attached baths",
      "Grand Living + Dining",
      "Chef's kitchen with island",
      "2 Private balconies",
    ],
    layout: "🛏️🛏️🛏️🛁🛁🛁🪴🪴",
    color: "#c0392b",
  },
];

export default function FloorPlans() {
  const [active, setActive] = useState("2bhk");
  const plan = plans.find((p) => p.id === active)!;

  return (
    <section id="floor-plans" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#d4a017] font-bold uppercase tracking-widest text-sm">
            Unit Configurations
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            Floor Plans
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Choose the perfect configuration for your family. All units are
            Vastu-compliant with premium finishes.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-gray-100 rounded-full p-1 gap-1">
            {plans.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active === p.id
                    ? "bg-[#1e3a5f] text-white shadow-md"
                    : "text-gray-600 hover:text-[#1e3a5f]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Plan content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" as const }}
            className="grid lg:grid-cols-2 gap-10 items-center"
          >
            {/* Layout visual */}
            <div className="bg-[#fafaf8] rounded-2xl border-2 border-dashed border-gray-200 p-10 flex flex-col items-center justify-center min-h-[300px]">
              <div className="text-6xl mb-6">{plan.layout}</div>
              <div className="text-[#1e3a5f] font-bold text-2xl">
                {plan.label} — {plan.area}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-2xl font-bold text-[#1e3a5f]">
                    {plan.rooms}
                  </div>
                  <div className="text-xs text-gray-500">Bedrooms</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-2xl font-bold text-[#1e3a5f]">
                    {plan.bathrooms}
                  </div>
                  <div className="text-xs text-gray-500">Bathrooms</div>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-2xl font-bold text-[#1e3a5f]">
                    {plan.balconies}
                  </div>
                  <div className="text-xs text-gray-500">Balconies</div>
                </div>
              </div>
            </div>

            {/* Plan details */}
            <div>
              {/* Pricing */}
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-[#1e3a5f]">
                  {plan.price}
                </span>
                <span className="text-gray-400 text-sm">onwards</span>
              </div>
              <div className="text-[#d4a017] font-semibold mb-1">
                {plan.pricePerSqft}
              </div>
              <div className="flex items-center gap-2 mb-6">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white ${
                    plan.available <= 5
                      ? "bg-red-500"
                      : plan.available <= 15
                      ? "bg-orange-500"
                      : "bg-green-500"
                  }`}
                >
                  {plan.available} units available
                </span>
                {plan.available <= 5 && (
                  <span className="text-red-500 text-xs font-semibold animate-pulse">
                    Almost sold out!
                  </span>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-2 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-600">
                    <span className="text-[#d4a017] font-bold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#register"
                  className="flex-1 text-center bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold py-4 rounded-full transition-colors"
                >
                  Book Site Visit
                </a>
                <a
                  href="https://wa.me/919898912345?text=Hi%21+I%27m+interested+in+Skyline+Heights+project.+Please+share+more+details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#25D366] hover:bg-[#20b858] text-white font-bold py-4 rounded-full transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
