import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Quote } from 'lucide-react';
import {
  buildWhatsAppUrl,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/siteData';

export const WhyChooseAndTestimonials: React.FC = () => {
  return (
    <>
      {/* Why Choose Us — Navy Blue & Gold Luxury Band */}
      <section className="py-20 md:py-28 bg-[#0B1B35] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E3B23C] uppercase">
                Why Choose Anayaa Homes
              </p>
              <h2
                className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-white"
                style={{ textWrap: 'balance' }}
              >
                Built on Clarity, Structural Integrity &amp; Direct Dealings
              </h2>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Assalam-o-Alaikum Anayaa Homes, I would like to discuss buying or investing in Lahore.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-white bg-[#D49E2A] hover:bg-[#BE8B1F] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
            >
              <span>SPEAK WITH AN ADVISOR</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="border border-white/15 bg-white/[0.03] p-7 hover:border-[#D49E2A]/60 transition-colors"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-[#E3B23C] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 md:py-28 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl pb-12 border-b border-slate-200">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49E2A] uppercase">
              Client Testimonials
            </p>
            <h2
              className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#0B1B35]"
              style={{ textWrap: 'balance' }}
            >
              Trusted by Homeowners &amp; Investors Across Lahore
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t, idx) => (
              <motion.blockquote
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="border border-slate-200 bg-[#F7F8FA] p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#D49E2A]" />
                  <p className="mt-5 text-[15px] leading-[1.7] text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-7 pt-5 border-t border-slate-200">
                  <p className="text-sm font-semibold text-[#0B1B35]">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{t.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
