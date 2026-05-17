"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cities = [
  "Ahmedabad",
  "Surat",
  "Vadodara",
  "Rajkot",
  "Gandhinagar",
  "Anand",
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Other",
];

const sources = [
  "Google Search",
  "Facebook / Instagram",
  "99acres / MagicBricks",
  "Friend / Family Referral",
  "Newspaper / Hoarding",
  "Site Visit",
  "Other",
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  unitType: string;
  budget: string;
  source: string;
}

export default function RegisterForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    city: "",
    unitType: "",
    budget: "",
    source: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="register" className="py-20 bg-[#1e3a5f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: summary */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <span className="text-[#d4a017] font-bold uppercase tracking-widest text-sm">
              Don&apos;t Miss Out
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-6">
              Register Your Interest Today
            </h2>

            {/* Scarcity alert */}
            <div className="bg-red-600/20 border border-red-400/40 rounded-xl p-4 mb-8">
              <div className="flex items-center gap-2 font-bold text-red-300 mb-1">
                <span className="animate-pulse">⚠️</span> Urgent: Limited Availability
              </div>
              <p className="text-red-200 text-sm">
                Only{" "}
                <strong className="text-white text-base">45 units remaining</strong>{" "}
                across all configurations. Pre-launch prices will be withdrawn
                once inventory is exhausted.
              </p>
            </div>

            {/* Project summary */}
            <div className="space-y-4 mb-8">
              {[
                ["🏗️", "Project", "Skyline Heights by Aarav Realty"],
                ["📍", "Location", "SG Highway, Ahmedabad, Gujarat"],
                ["🏠", "Units", "2BHK (₹45L) · 3BHK (₹62L) · 3BHK Premium (₹74L)"],
                ["✅", "RERA", "GJ/CMP/XXXXX/2024 — Fully Registered"],
                ["🗓️", "Possession", "December 2025"],
              ].map(([icon, key, value]) => (
                <div key={key} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{icon}</span>
                  <div>
                    <div className="text-white/50 text-xs uppercase">{key}</div>
                    <div className="text-white font-semibold text-sm">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp alternative */}
            <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl p-4">
              <div className="text-white font-semibold mb-2 text-sm">
                Prefer WhatsApp?
              </div>
              <a
                href="https://wa.me/919898912345?text=Hi%21+I%27m+interested+in+Skyline+Heights+project.+Please+share+more+details."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white font-bold px-5 py-3 rounded-full text-sm transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp Now
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-[#1e3a5f] font-bold text-2xl mb-3">
                    Thank You!
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                    Your interest has been registered. Our sales team will
                    contact you{" "}
                    <strong className="text-[#1e3a5f]">within 2 hours</strong>{" "}
                    with exclusive pricing details.
                  </p>
                  <div className="mt-6 bg-[#1e3a5f] text-white text-xs px-4 py-2 rounded-full">
                    ✅ RERA No: GJ/CMP/XXXXX/2024
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <h3 className="text-[#1e3a5f] font-bold text-xl mb-6">
                    Get Exclusive Price & Floor Plan
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Rajesh Patel"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 98989 12345"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="rajesh@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f]"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                        Your City *
                      </label>
                      <select
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] bg-white"
                      >
                        <option value="">Select City</option>
                        {cities.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                        Unit Type *
                      </label>
                      <select
                        name="unitType"
                        value={form.unitType}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] bg-white"
                      >
                        <option value="">Select Unit</option>
                        <option value="2bhk">2BHK (₹45L)</option>
                        <option value="3bhk">3BHK (₹62L)</option>
                        <option value="3bhk-premium">3BHK Premium (₹74L)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] bg-white"
                      >
                        <option value="">Select Budget</option>
                        <option value="40-50">₹40–50 Lakhs</option>
                        <option value="50-65">₹50–65 Lakhs</option>
                        <option value="65-80">₹65–80 Lakhs</option>
                        <option value="80+">₹80 Lakhs+</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1.5">
                        How Did You Hear?
                      </label>
                      <select
                        name="source"
                        value={form.source}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] bg-white"
                      >
                        <option value="">Select Source</option>
                        {sources.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#d4a017] hover:bg-[#b8880f] text-[#1e3a5f] font-bold py-4 rounded-full text-base transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                  >
                    {loading ? "Submitting..." : "Register Interest — Get Exclusive Price"}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    🔒 Your details are 100% secure. No spam, guaranteed.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
