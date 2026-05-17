"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    id: "ready",
    title: "Ready to Move In",
    subtitle: "10:90 Plan",
    badge: "Most Popular",
    badgeColor: "bg-[#d4a017] text-[#1e3a5f]",
    steps: [
      { label: "Booking Amount", pct: "10%", desc: "Pay 10% at booking" },
      { label: "On Possession", pct: "90%", desc: "Pay 90% via home loan / own funds" },
    ],
    highlight: true,
    benefit: "Move in immediately after booking. Ideal for end-users.",
  },
  {
    id: "clp",
    title: "Construction Linked",
    subtitle: "20:20:20:20:20 Plan",
    badge: "Low Risk",
    badgeColor: "bg-blue-600 text-white",
    steps: [
      { label: "Booking", pct: "20%", desc: "At booking" },
      { label: "Foundation", pct: "20%", desc: "On completion" },
      { label: "Structure", pct: "20%", desc: "On slab casting" },
      { label: "Finishing", pct: "20%", desc: "On finishing work" },
      { label: "Possession", pct: "20%", desc: "On handover" },
    ],
    highlight: false,
    benefit: "Pay as per construction progress. Safest for investors.",
  },
  {
    id: "dp",
    title: "Down Payment Plan",
    subtitle: "5% Discount Offered",
    badge: "Save More",
    badgeColor: "bg-green-600 text-white",
    steps: [
      { label: "Booking", pct: "10%", desc: "At booking" },
      { label: "Within 30 days", pct: "85%", desc: "Lump sum payment" },
      { label: "Possession", pct: "5%", desc: "On handover" },
    ],
    highlight: false,
    benefit: "Pay upfront and enjoy an additional 5% discount on base price.",
  },
];

const banks = ["SBI", "HDFC", "ICICI", "Axis Bank"];

function calcEMI(principal: number, ratePercent: number, tenureYears: number): number {
  const r = ratePercent / 12 / 100;
  const n = tenureYears * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export default function PaymentPlan() {
  const [loanAmount, setLoanAmount] = useState(4000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const emi = calcEMI(loanAmount, rate, tenure);

  return (
    <section className="py-20 bg-white" id="payment">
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
            Flexible Financing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            Payment Plans
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Choose a plan that fits your financial comfort. Our sales team will
            guide you through the best option for your needs.
          </p>
        </motion.div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 border-2 transition-all ${
                plan.highlight
                  ? "border-[#d4a017] bg-[#1e3a5f] text-white"
                  : "border-gray-100 bg-[#fafaf8] text-[#1e3a5f]"
              }`}
            >
              {/* Badge */}
              <span
                className={`absolute -top-3 left-6 text-xs font-bold px-3 py-1 rounded-full ${plan.badgeColor}`}
              >
                {plan.badge}
              </span>

              <h3 className={`font-bold text-xl mt-2 mb-1 ${plan.highlight ? "text-[#d4a017]" : "text-[#1e3a5f]"}`}>
                {plan.title}
              </h3>
              <div className={`text-sm mb-4 ${plan.highlight ? "text-white/70" : "text-gray-500"}`}>
                {plan.subtitle}
              </div>

              {/* Steps */}
              <div className="space-y-3 mb-5">
                {plan.steps.map((step) => (
                  <div
                    key={step.label}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 ${
                      plan.highlight ? "bg-white/10" : "bg-white border border-gray-100"
                    }`}
                  >
                    <div>
                      <div className={`text-xs font-semibold ${plan.highlight ? "text-white/80" : "text-gray-600"}`}>
                        {step.label}
                      </div>
                      <div className={`text-xs ${plan.highlight ? "text-white/50" : "text-gray-400"}`}>
                        {step.desc}
                      </div>
                    </div>
                    <div className={`text-xl font-bold ${plan.highlight ? "text-[#d4a017]" : "text-[#1e3a5f]"}`}>
                      {step.pct}
                    </div>
                  </div>
                ))}
              </div>

              <p className={`text-xs leading-relaxed mb-5 ${plan.highlight ? "text-white/60" : "text-gray-500"}`}>
                {plan.benefit}
              </p>

              <a
                href="#register"
                className={`block text-center font-bold py-3 rounded-full text-sm transition-colors ${
                  plan.highlight
                    ? "bg-[#d4a017] text-[#1e3a5f] hover:bg-[#b8880f]"
                    : "bg-[#1e3a5f] text-white hover:bg-[#162d4a]"
                }`}
              >
                Choose This Plan
              </a>
            </motion.div>
          ))}
        </div>

        {/* Banks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h3 className="text-center text-[#1e3a5f] font-bold text-xl mb-6">
            Pre-Approved Home Loans
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {banks.map((bank) => (
              <div
                key={bank}
                className="relative flex items-center gap-2 bg-white border-2 border-gray-100 rounded-xl px-6 py-4 shadow-sm"
              >
                <span className="font-bold text-[#1e3a5f] text-lg">🏦 {bank}</span>
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Pre-approved
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* EMI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#fafaf8] border border-gray-100 rounded-2xl p-8 max-w-2xl mx-auto"
        >
          <h3 className="text-[#1e3a5f] font-bold text-xl mb-6 text-center">
            EMI Calculator
          </h3>
          <div className="space-y-5">
            <div>
              <label className="text-sm font-semibold text-gray-600 mb-2 flex justify-between">
                <span>Loan Amount</span>
                <span className="text-[#1e3a5f]">₹{(loanAmount / 100000).toFixed(1)} Lakhs</span>
              </label>
              <input
                type="range"
                min={1000000}
                max={10000000}
                step={100000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-[#1e3a5f]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600 mb-2 flex justify-between">
                <span>Interest Rate</span>
                <span className="text-[#1e3a5f]">{rate}% p.a.</span>
              </label>
              <input
                type="range"
                min={6}
                max={14}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-[#1e3a5f]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600 mb-2 flex justify-between">
                <span>Tenure</span>
                <span className="text-[#1e3a5f]">{tenure} years</span>
              </label>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full accent-[#1e3a5f]"
              />
            </div>
          </div>
          <div className="mt-6 bg-[#1e3a5f] rounded-xl p-5 text-center">
            <div className="text-white/70 text-sm mb-1">Estimated Monthly EMI</div>
            <div className="text-[#d4a017] text-4xl font-bold">
              ₹{Math.round(emi).toLocaleString("en-IN")}
            </div>
            <div className="text-white/50 text-xs mt-2">
              *Indicative only. Actual EMI may vary based on bank terms.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
