"use client";

import { motion } from "framer-motion";

const locationAdvantages = [
  { icon: "✈️", label: "Sardar Patel Intl. Airport", dist: "18 km · 25 mins" },
  { icon: "🏫", label: "DPS & Navrachna Schools", dist: "2 km · 5 mins" },
  { icon: "🏥", label: "Sterling Hospital", dist: "3.5 km · 8 mins" },
  { icon: "💻", label: "Infosys IT Park", dist: "6 km · 12 mins" },
  { icon: "🛣️", label: "SG Highway", dist: "1.2 km · 3 mins" },
  { icon: "🛒", label: "AlphaOne Mall", dist: "4 km · 10 mins" },
  { icon: "🕌", label: "BRTS Bus Corridor", dist: "0.5 km · 2 mins" },
  { icon: "🚇", label: "Metro Station (Phase 2)", dist: "1 km · 4 mins" },
];

const connectivityBadges = [
  "SG Highway",
  "SP Ring Road",
  "BRTS Rapid Bus",
  "Metro Phase 2",
  "Gandhinagar 35km",
];

export default function LocationMap() {
  return (
    <section id="location" className="py-20 bg-[#fafaf8]">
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
            Strategic Location
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            Prime Location Advantages
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Located in the heart of Ahmedabad's fastest-growing corridor —
            everything you need is minutes away.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl border-2 border-gray-100"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235013.62413105!2d72.40674139355466!3d23.020906398576545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Skyline Heights Location Map — Ahmedabad"
            />
            <div className="bg-[#1e3a5f] px-4 py-3 flex items-center gap-2">
              <span className="text-[#d4a017]">📍</span>
              <span className="text-white text-sm font-semibold">
                Skyline Heights, SG Highway Corridor, Ahmedabad, Gujarat 380054
              </span>
            </div>
          </motion.div>

          {/* Location advantages */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-[#1e3a5f] font-bold text-xl mb-6">
              What's Nearby
            </h3>
            <div className="space-y-3 mb-8">
              {locationAdvantages.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 bg-white rounded-xl px-4 py-3.5 border border-gray-100 shadow-sm hover:border-[#d4a017]/30 hover:shadow-md transition-all"
                >
                  <span className="text-2xl w-8 text-center">{item.icon}</span>
                  <div className="flex-1">
                    <div className="text-[#1e3a5f] font-semibold text-sm">
                      {item.label}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block bg-[#1e3a5f]/10 text-[#1e3a5f] text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
                      {item.dist}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Connectivity badges */}
            <div>
              <h4 className="text-[#1e3a5f] font-semibold text-sm mb-3 uppercase tracking-widest">
                Connectivity
              </h4>
              <div className="flex flex-wrap gap-2">
                {connectivityBadges.map((badge) => (
                  <span
                    key={badge}
                    className="bg-[#d4a017]/10 border border-[#d4a017]/30 text-[#1e3a5f] text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
