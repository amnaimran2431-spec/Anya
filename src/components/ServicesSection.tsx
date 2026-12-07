import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, SERVICES } from '../data/siteData';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[#F7F8FA] border-y border-slate-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D49E2A] uppercase">
              Our Services
            </p>
            <h2
              className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#0B1B35]"
              style={{ textWrap: 'balance' }}
            >
              Complete Residential &amp; Plot Solutions Under One Roof
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            From brand-new double-storey residences to flexible installment
            schedules and verified plot transfers, every service is structured
            around clarity and long-term value.
          </p>
        </div>

        {/* 6 Core Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-[#D49E2A]/70 transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#D49E2A] tabular-nums">
                    {service.index}.
                  </span>
                  <span className="h-[1px] w-10 bg-slate-200 group-hover:bg-[#D49E2A] transition-colors" />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#0B1B35]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                <p className="text-[11px] font-medium text-slate-500">
                  {service.detail}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Assalam-o-Alaikum Anayaa Homes, I would like details regarding ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.08em] text-[#0B1B35] hover:text-[#D49E2A] transition-colors uppercase shrink-0"
                  aria-label={`Inquire about ${service.title}`}
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
