import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  ABOUT_MEDIA,
  buildWhatsAppUrl,
  BUSINESS_INFO,
} from '../data/siteData';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Architectural Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 relative overflow-hidden bg-slate-100 min-h-[340px] lg:min-h-[480px]"
          >
            {!imgError ? (
              <img
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0B1B35] to-[#1C3867] flex items-center justify-center p-8 text-white/80 text-sm">
                {BUSINESS_INFO.legalName} — Lahore Residential Communities
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B1B35]/90 via-[#0B1B35]/55 to-transparent p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E3B23C] uppercase">
                Faizpur Interchange Corridor · Lahore
              </p>
              <p className="mt-1 text-sm text-white/95 font-normal">
                Head Office: 61 Block A, Omega Residencia
              </p>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative & Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49E2A] uppercase">
                About Anayaa Homes Pvt Ltd
              </p>
              <h2
                className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#0B1B35] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Delivering Verified Homes &amp; Smart Investments Across Lahore
              </h2>

              <p className="mt-5 text-[15px] leading-[1.7] text-slate-600">
                Anayaa Homes Pvt Ltd is a dedicated real estate advisory and
                residential builder headquartered at 61 Block A, Omega
                Residencia, near Al Rehman Garden Phase 2 and Faizpur
                Interchange, Lahore. We specialize in newly built 3 Marla and 5
                Marla double-storey houses, luxury fully furnished residences,
                and possession-ready plots tailored for families and long-term
                investors.
              </p>

              <p className="mt-4 text-[15px] leading-[1.7] text-slate-600">
                Whether you prefer a swift cash purchase with immediate key
                handover or a structured monthly installment plan, every listing
                is thoroughly vetted for clean society transfer, structural
                quality, and strong neighborhood growth.
              </p>
            </div>

            {/* Clean Typographic Highlights */}
            <div className="mt-8 pt-7 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-semibold text-[#0B1B35] tabular-nums">
                  3 &amp; 5 Marla
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Modern Double-Storey Homes
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#0B1B35] tabular-nums">
                  Cash &amp; Plans
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Flexible Installment Terms
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#0B1B35] tabular-nums">
                  3 Prime Zones
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Faizpur Interchange Belt
                </p>
              </div>
            </div>

            {/* Office Location & Direct Contact */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-xs text-slate-600 max-w-sm">
                <MapPin className="w-4 h-4 text-[#D49E2A] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.officeAddress}</span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1B35] border border-slate-300 hover:border-[#0B1B35] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D49E2A]" />
                  <span>Call Office</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum Anayaa Homes, I would like to schedule a visit to your Omega Residencia office.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors whitespace-nowrap"
                >
                  <span>WhatsApp Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
