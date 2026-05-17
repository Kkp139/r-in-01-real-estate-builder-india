"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Is Skyline Heights RERA registered?",
    a: "Yes, Skyline Heights is fully registered under Gujarat RERA (Real Estate Regulation and Development Act, 2016). Our RERA registration number is GJ/CMP/XXXXX/2024. You can verify the project details anytime at gujrera.gujarat.gov.in. RERA registration ensures complete legal protection for your investment.",
  },
  {
    q: "What is the expected possession date?",
    a: "The possession date as registered with Gujarat RERA is December 2025. Aarav Realty has a 100% on-time delivery track record across all 50+ projects completed in the last 15 years. In case of any delay, buyers are entitled to compensation as per RERA guidelines.",
  },
  {
    q: "How do I apply for a home loan?",
    a: "We have pre-approved home loan tie-ups with SBI, HDFC Bank, ICICI Bank, and Axis Bank. Our dedicated loan assistance desk is available 6 days a week to help you with documentation and loan processing. Loans up to 80% of the property value are available at competitive interest rates starting 8.5% p.a.",
  },
  {
    q: "Is the payment plan flexible?",
    a: "Yes, we offer three flexible payment plans: (1) 10:90 Plan — pay 10% at booking and 90% on possession, ideal for home loan buyers. (2) Construction Linked Plan (20:20:20:20:20) — pay in stages as per construction milestones. (3) Down Payment Plan — pay upfront and get an additional 5% discount on the base price.",
  },
  {
    q: "Is car parking included in the price?",
    a: "Each unit comes with one dedicated covered car parking space included in the price. Additional parking can be purchased separately at ₹3 Lakhs per space, subject to availability. All parking spaces are numbered and allotted at the time of agreement.",
  },
  {
    q: "What are the maintenance charges?",
    a: "The society maintenance is currently estimated at ₹2.5 per sqft per month. So for a 950 sqft 2BHK unit, the monthly maintenance is approximately ₹2,375. This covers security, lift maintenance, landscaping, clubhouse upkeep, and common area power. The maintenance amount may be revised periodically by the Residents' Welfare Association.",
  },
  {
    q: "What is the resale and rental potential?",
    a: "Skyline Heights is located in Ahmedabad's prime SG Highway corridor, one of the fastest-appreciating micro-markets in Gujarat. Property values in this area have grown at 8–12% CAGR over the last 5 years. Rental yields are 3–4% per annum. The location's proximity to IT parks, schools, and hospitals ensures strong demand.",
  },
  {
    q: "What construction quality certifications does the project have?",
    a: "Skyline Heights uses M-30 grade RCC cement, premium Kajaria tiles, CP Fittings, and Anchor-brand electrical fittings. The project holds IGBC Green Building certification and follows IS code seismic Zone III standards. All structural drawings are approved by a licensed structural consultant and are available for review at our site office.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-[#fafaf8]" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#d4a017] font-bold uppercase tracking-widest text-sm">
            Have Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500">
            Everything you need to know about Skyline Heights and your home purchase.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`bg-white rounded-2xl border transition-colors ${
                openIndex === i
                  ? "border-[#d4a017]/50 shadow-md"
                  : "border-gray-100 hover:border-gray-200"
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-[#1e3a5f] font-semibold text-sm sm:text-base">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 text-[#d4a017] text-xl font-bold"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" as const }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA below FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <p className="text-gray-500 text-sm mb-4">
            Still have questions? Our experts are here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="tel:+919898912345"
              className="inline-flex items-center justify-center gap-2 bg-[#1e3a5f] text-white font-bold px-6 py-3 rounded-full text-sm hover:bg-[#162d4a] transition-colors"
            >
              📞 Call +91 98989 12345
            </a>
            <a
              href="https://wa.me/919898912345?text=Hi%21+I%27m+interested+in+Skyline+Heights+project.+Please+share+more+details."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-full text-sm hover:bg-[#20b858] transition-colors"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
