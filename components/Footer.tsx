import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1e3a5f] text-white" id="contact">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🏢</span>
              <div>
                <div className="text-[#d4a017] font-bold text-xl leading-none">
                  Skyline Heights
                </div>
                <div className="text-white/60 text-xs">by Aarav Realty</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Premium 2BHK &amp; 3BHK apartments in Ahmedabad. RERA registered.
              Trusted by 5000+ families across Gujarat since 2009.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-white/70">
                <span className="text-[#d4a017]">✅</span>
                <span className="font-semibold text-[#d4a017]">
                  RERA No: GJ/CMP/XXXXX/2024
                </span>
              </div>
              <div className="text-white/50 text-xs">
                Verify at gujrera.gujarat.gov.in
              </div>
            </div>
          </div>

          {/* Column 2: Project Info */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">
              Project Info
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>2BHK — 950 sqft from ₹45 Lakhs</li>
              <li>3BHK — 1250 sqft from ₹62 Lakhs</li>
              <li>3BHK Premium — 1450 sqft from ₹74 Lakhs</li>
              <li>3 Towers · 12 Storeys · 200 Units</li>
              <li>Possession: December 2025</li>
              <li>Location: SG Highway, Ahmedabad</li>
            </ul>
          </div>

          {/* Column 3: Developer */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">
              Developer
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Aarav Realty Pvt. Ltd.</li>
              <li>Est. 2009 · Ahmedabad, Gujarat</li>
              <li>50+ Projects Delivered</li>
              <li>5000+ Happy Families</li>
              <li>CIN: U45200GJ2009PTC123456</li>
              <li>
                <a
                  href="https://gujrera.gujarat.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4a017] hover:underline"
                >
                  RERA Portal ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+919898912345"
                  className="flex items-center gap-2 text-white/70 hover:text-[#d4a017] transition-colors"
                >
                  📞 +91 98989 12345
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919898912345?text=Hi%21+I%27m+interested+in+Skyline+Heights+project.+Please+share+more+details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#25D366] hover:text-[#20b858] transition-colors font-semibold"
                >
                  💬 WhatsApp Enquiry
                </a>
              </li>
              <li className="text-white/60">
                📧 info@aaravrealty.in
              </li>
              <li className="text-white/60 text-xs leading-relaxed mt-3">
                Sales Office: 301, Shivalik Business Hub,<br />
                SG Highway, Ahmedabad — 380054<br />
                Mon–Sat: 10AM–7PM · Sun: 11AM–5PM
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* SEO keywords strip */}
      <div className="border-t border-white/10 bg-[#162d4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-white/30 text-xs text-center leading-relaxed">
            New flats Ahmedabad · 2BHK apartments Gujarat · Real estate builder
            Ahmedabad · Under construction flats Ahmedabad · Affordable homes Gujarat ·
            RERA registered projects Gujarat · 3BHK apartments SG Highway ·
            Residential projects Ahmedabad 2025
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 bg-[#162d4a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
            <div>
              © {currentYear} Aarav Realty Pvt. Ltd. All rights reserved.
              RERA No: GJ/CMP/XXXXX/2024
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white/60 transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white/60 transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
